import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  Object3D,
} from "three"
import { R } from "../model/physics/constants"
import { Session } from "../network/client/session"
import { TableGeometry } from "./tablegeometry"

export interface CrowdSeat {
  x: number
  y: number
  z: number
  rotZ: number
  scaleW: number
  scaleH: number
}

const shirtPalette = [
  0x1d4ed8, 0xb91c1c, 0x047857, 0x6d28d9, 0xd97706, 0x334155, 0xbe185d,
  0x0f766e, 0xe2e8f0, 0x1e293b,
]
const skinPalette = [0xfde68a, 0xfcd34d, 0xd97706, 0x92400e, 0xfecaca]
const tournamentShirtPalette = [0x111827, 0x1f2937, 0x0b0f14, 0x374151]

/**
 * Tiered stands that stand in for the room when the page is opened with
 * `?crowd=N`: the floor the table stands on, three rows of risers and an
 * instanced seated crowd of N spectators, all facing the table.
 *
 * Seating is solved around the configured table, so the arena is the right size
 * for any rule or `?tableSize=`. Only the seat count comes from outside; the
 * measurements below are tuned here, and the crowd is clamped to what the tiers
 * hold rather than growing more rows than a stand would have.
 *
 * The crowd only moves while a cheer runs, which `cheer()` starts and the
 * render update ticks with `update()`, so idle frames cost a guard and the
 * instance matrices are never rewritten while a shot is live.
 */
export class Crowd {
  // Layout knobs, in metres. Tune these; callers only choose how many people.
  private static readonly floorZ = -0.55
  private static readonly frontRow = R * 115
  private static readonly tiers = 3
  // Height of the first tread over the arena floor, then the rise and tread
  // depth of each further row.
  private static readonly firstRowHeight = 0.41
  private static readonly tierHeight = 0.36
  private static readonly tierDepth = 0.4
  private static readonly minPitch = R * 12.5
  // Tallest random figure scale; widths and heights draw from 0.88 up to this.
  private static readonly maxSize = 0.9
  private static readonly cheerDuration = 3.2

  readonly seats: readonly CrowdSeat[]
  /** Seats placed, which is below the requested count if the tiers overflow. */
  readonly placed: number
  /** Seats the tiers hold at `minPitch`. */
  readonly capacity: number
  /** Distance from the centre to the outer edge of the top tier. */
  readonly xWall: number
  readonly yWall: number

  private readonly group = new Group()
  private readonly dummy = new Object3D()
  private readonly phases: Float32Array
  private readonly speeds: Float32Array
  private bodies?: InstancedMesh
  private heads?: InstancedMesh
  private elapsed = 0
  private cheering = false

  constructor(spectators: number) {
    const outer = Crowd.frontRow + Crowd.tiers * Crowd.tierDepth
    this.xWall = TableGeometry.X + outer
    this.yWall = TableGeometry.Y + outer

    const rings = Crowd.rings()
    this.capacity = rings.reduce(
      (total, ring) => total + Math.floor(ring.length / Crowd.minPitch),
      0
    )
    const wanted = Math.min(Math.max(0, Math.floor(spectators)), this.capacity)
    this.seats = Crowd.layout(rings, wanted)
    this.placed = this.seats.length

    this.phases = new Float32Array(this.placed)
    this.speeds = new Float32Array(this.placed)
    for (let i = 0; i < this.placed; i++) {
      this.phases[i] = Crowd.noise(i) * Math.PI * 2
      this.speeds[i] = 10 + Crowd.noise(i + 137) * 6
    }
  }

  /** The arena named by `?crowd=N`, or undefined when the parameter is absent. */
  static fromUrl(): Crowd | undefined {
    const params = new URLSearchParams(globalThis.location?.search ?? "")
    const raw = params.get("crowd")
    if (raw === null) return undefined
    const count = Number.parseInt(raw, 10)
    if (!Number.isFinite(count) || count < 1) return undefined
    return new Crowd(count)
  }

  /** Seat lines for each tier, sized from the current table geometry. */
  private static rings() {
    const rings: { rx: number; ry: number; length: number; z: number }[] = []
    for (let t = 0; t < Crowd.tiers; t++) {
      const tread = Crowd.frontRow + t * Crowd.tierDepth + Crowd.tierDepth / 2
      const rx = TableGeometry.X + tread
      const ry = TableGeometry.Y + tread
      rings.push({
        rx,
        ry,
        length: 4 * (rx + ry),
        z: Crowd.floorZ + Crowd.firstRowHeight + t * Crowd.tierHeight,
      })
    }
    return rings
  }

  /**
   * Fixed-pitch seating: every tier is a regular grid of slots at `minPitch`,
   * and the spectators who did not come leave random empty seats in that grid.
   * Spacing between neighbours never grows, which is what makes it read as a
   * real stand instead of a scatter of people. Each tier is filled roughly in
   * proportion to the slots it holds.
   */
  private static layout(
    rings: { rx: number; ry: number; length: number; z: number }[],
    wanted: number
  ): CrowdSeat[] {
    const slots = rings.map((ring) => ({
      ring,
      count: Math.floor(ring.length / Crowd.minPitch),
    }))
    const capacity = slots.reduce((total, tier) => total + tier.count, 0)
    const filled = slots.map((tier) =>
      capacity > 0 ? Math.floor((wanted * tier.count) / capacity) : 0
    )

    let spare = wanted - filled.reduce((total, count) => total + count, 0)
    for (let t = 0; t < filled.length && spare > 0; t++) {
      const add = Math.min(spare, slots[t].count - filled[t])
      filled[t] += add
      spare -= add
    }

    const seats: CrowdSeat[] = []
    for (let t = 0; t < slots.length; t++) {
      const { ring, count } = slots[t]
      const empty = count - filled[t]
      // Rank the slots, then leave the lowest ranks standing empty.
      const order = Array.from({ length: count }, (_, i) => i).sort(
        (a, b) => Crowd.noise(a + t * 1013.7) - Crowd.noise(b + t * 1013.7)
      )
      const holes = new Set(order.slice(0, empty))
      const spread = Crowd.maxSize - 0.88

      for (let i = 0; i < count; i++) {
        if (holes.has(i)) continue
        const seat = Crowd.seatAt(ring.rx, ring.ry, (i + 0.5) * Crowd.minPitch)
        seats.push({
          x: seat.x,
          y: seat.y,
          z: ring.z,
          rotZ: seat.rotZ,
          scaleW: 0.88 + Crowd.noise(seats.length * 2) * spread,
          scaleH: 0.88 + Crowd.noise(seats.length * 2 + 1) * spread,
        })
      }
    }
    return seats
  }

  /** Walk a tier's seat line anticlockwise from its -X/-Y corner. */
  private static seatAt(rx: number, ry: number, distance: number) {
    const sideX = 2 * rx
    const sideY = 2 * ry
    let d = distance
    if (d < sideX) return { x: -rx + d, y: -ry, rotZ: 0 }
    d -= sideX
    if (d < sideY) return { x: rx, y: -ry + d, rotZ: Math.PI / 2 }
    d -= sideY
    if (d < sideX) return { x: rx - d, y: ry, rotZ: Math.PI }
    d -= sideX
    return { x: -rx, y: ry - d, rotZ: -Math.PI / 2 }
  }

  /** Deterministic 0..1 from an index, so every reload seats the same crowd. */
  private static noise(n: number): number {
    const value = Math.sin(n * 12.9898) * 43758.5453
    return value - Math.floor(value)
  }

  /** The arena: floor mat, risers and the seated crowd. No lights of its own. */
  generateRoom(): Group {
    const tiers = Crowd.tiers
    const tierHeight = Crowd.tierHeight
    const tierDepth = Crowd.tierDepth
    const innerHalfW = TableGeometry.X + Crowd.frontRow
    const innerHalfD = TableGeometry.Y + Crowd.frontRow
    const tournament = Boolean(Session.getInstance().tournamentId)
    const group = this.group

    group.add(this.floorMesh(tournament))

    const risers = new InstancedMesh(
      Crowd.riserGeometry(),
      new MeshLambertMaterial({
        color: tournament ? 0x111111 : 0x1e293b,
        flatShading: true,
      }),
      tiers * 4
    )
    let index = 0
    for (let t = 0; t < tiers; t++) {
      const h = Crowd.firstRowHeight + t * tierHeight
      const offsetX = innerHalfW + t * tierDepth
      const offsetY = innerHalfD + t * tierDepth
      const spanX = offsetX * 2 + tierDepth * 2
      const spanY = offsetY * 2
      const sides = [
        { x: 0, y: -(offsetY + tierDepth / 2), rotZ: 0, span: spanX },
        { x: 0, y: offsetY + tierDepth / 2, rotZ: Math.PI, span: spanX },
        {
          x: -(offsetX + tierDepth / 2),
          y: 0,
          rotZ: -Math.PI / 2,
          span: spanY,
        },
        {
          x: offsetX + tierDepth / 2,
          y: 0,
          rotZ: Math.PI / 2,
          span: spanY,
        },
      ]
      for (const side of sides) {
        this.dummy.rotation.set(0, 0, side.rotZ)
        this.dummy.scale.set(side.span, tierDepth, h)
        this.dummy.position.set(side.x, side.y, Crowd.floorZ + h / 2)
        this.dummy.updateMatrix()
        risers.setMatrixAt(index++, this.dummy.matrix)
      }
    }
    risers.instanceMatrix.needsUpdate = true
    group.add(risers)

    if (this.placed > 0) {
      const bodies = new InstancedMesh(
        Crowd.figureGeometry(0.34, 0.24, 0.44),
        new MeshLambertMaterial({ flatShading: true }),
        this.placed
      )
      const heads = new InstancedMesh(
        Crowd.figureGeometry(0.18, 0.18, 0.18),
        new MeshLambertMaterial({ flatShading: true }),
        this.placed
      )
      const shirts = tournament ? tournamentShirtPalette : shirtPalette
      const color = new Color()
      for (let i = 0; i < this.placed; i++) {
        bodies.setColorAt(
          i,
          color.setHex(shirts[Math.floor(Crowd.noise(i + 7) * shirts.length)])
        )
        heads.setColorAt(
          i,
          color.setHex(
            skinPalette[Math.floor(Crowd.noise(i + 71) * skinPalette.length)]
          )
        )
      }
      if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true
      if (heads.instanceColor) heads.instanceColor.needsUpdate = true
      this.bodies = bodies
      this.heads = heads
      group.add(bodies, heads)
      this.seatAll()
    }

    return group
  }

  /** Start the celebration; calling it again while one runs restarts it. */
  cheer(): void {
    this.cheering = true
    this.elapsed = 0
  }

  get isCheering(): boolean {
    return this.cheering
  }

  /**
   * Advance an active cheer. Callers tick this from the render update, which a
   * caller should only do while the balls are stationary, so the animation can
   * never overlap a shot.
   */
  update(elapsed: number): void {
    const bodies = this.bodies
    const heads = this.heads
    if (!this.cheering || !bodies || !heads) return

    this.elapsed += elapsed
    if (this.elapsed >= Crowd.cheerDuration) {
      this.cheering = false
      this.elapsed = 0
      this.seatAll()
      return
    }

    const progress = this.elapsed / Crowd.cheerDuration
    const envelope = Math.sin(progress * Math.PI) * (1 - progress * 0.35)

    for (let i = 0; i < this.placed; i++) {
      const seat = this.seats[i]
      const phase = this.phases[i]
      const speed = this.speeds[i]
      const jump =
        Math.abs(Math.sin(this.elapsed * speed + phase)) * 0.13 * envelope
      const sway =
        Math.sin(this.elapsed * (speed * 0.6) + phase) * 0.11 * envelope

      this.dummy.rotation.set(0, sway, seat.rotZ)
      this.dummy.scale.set(seat.scaleW, seat.scaleW, seat.scaleH)
      this.dummy.position.set(
        seat.x,
        seat.y,
        seat.z + 0.18 * seat.scaleH + jump
      )
      this.dummy.updateMatrix()
      bodies.setMatrixAt(i, this.dummy.matrix)
      this.dummy.position.set(
        seat.x,
        seat.y,
        seat.z + 0.46 * seat.scaleH + jump * 1.08
      )
      this.dummy.updateMatrix()
      heads.setMatrixAt(i, this.dummy.matrix)
    }
    bodies.instanceMatrix.needsUpdate = true
    heads.instanceMatrix.needsUpdate = true
  }

  /** Write the resting pose into the instance matrices. */
  private seatAll(): void {
    const bodies = this.bodies
    const heads = this.heads
    if (!bodies || !heads) return
    for (let i = 0; i < this.placed; i++) {
      const seat = this.seats[i]
      this.dummy.rotation.set(0, 0, seat.rotZ)
      this.dummy.scale.set(seat.scaleW, seat.scaleW, seat.scaleH)
      this.dummy.position.set(seat.x, seat.y, seat.z + 0.18 * seat.scaleH)
      this.dummy.updateMatrix()
      bodies.setMatrixAt(i, this.dummy.matrix)
      this.dummy.position.set(seat.x, seat.y, seat.z + 0.46 * seat.scaleH)
      this.dummy.updateMatrix()
      heads.setMatrixAt(i, this.dummy.matrix)
    }
    bodies.instanceMatrix.needsUpdate = true
    heads.instanceMatrix.needsUpdate = true
  }

  /** Arena floor and table mat as one vertex-coloured, single-draw-call mesh. */
  private floorMesh(tournament: boolean): Mesh {
    const outer =
      Crowd.frontRow + Crowd.tiers * Crowd.tierDepth + Crowd.tierDepth * 2
    const half = TableGeometry.X + outer
    const tint = new Color()
    const positions: number[] = []
    const colors: number[] = []

    // Both quads are centred on the origin. The mat is lifted a hair off the
    // floor so the two coplanar surfaces cannot z-fight.
    const quad = (halfW: number, halfD: number, z: number, hex: number) => {
      tint.setHex(hex)
      const corners = [
        [-halfW, -halfD],
        [halfW, -halfD],
        [halfW, halfD],
        [-halfW, -halfD],
        [halfW, halfD],
        [-halfW, halfD],
      ]
      for (const [x, y] of corners) {
        positions.push(x, y, z)
        colors.push(tint.r, tint.g, tint.b)
      }
    }

    quad(half, half, Crowd.floorZ, tournament ? 0x000000 : 0x14171f)
    quad(
      TableGeometry.X + R * 12,
      TableGeometry.Y + R * 12,
      Crowd.floorZ + 0.005,
      tournament ? 0x000000 : 0x3b1219
    )

    const geometry = new BufferGeometry()
    geometry.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(positions), 3)
    )
    geometry.setAttribute(
      "color",
      new BufferAttribute(new Float32Array(colors), 3)
    )
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()

    return new Mesh(geometry, new MeshLambertMaterial({ vertexColors: true }))
  }

  /** Open L tread: the walking surface plus the inner face seen from the table. */
  private static riserGeometry(): BufferGeometry {
    const geometry = new BufferGeometry()
    geometry.setAttribute(
      "position",
      new BufferAttribute(
        new Float32Array([
          // Top tread (+Z)
          -0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5,
          0.5, 0.5, -0.5, 0.5, 0.5,
          // Inner vertical face (+Y)
          -0.5, 0.5, -0.5, 0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, -0.5, -0.5,
          0.5, 0.5, 0.5, 0.5, 0.5,
        ]),
        3
      )
    )
    geometry.computeVertexNormals()
    return geometry
  }

  /**
   * Box built from only the faces a seated spectator can show. Spectators face
   * the table, so the outward back is never seen, and the bottom is hidden by
   * the riser under a body and by the body under a head: 4 faces, 8 triangles.
   */
  private static figureGeometry(
    w: number,
    d: number,
    h: number
  ): BufferGeometry {
    const hw = w / 2
    const hd = d / 2
    const hh = h / 2
    const positions: number[] = []

    const quad = (a: number[], b: number[], c: number[], e: number[]) => {
      positions.push(...a, ...b, ...c, ...a, ...c, ...e)
    }

    // Front (+Y), right (+X), left (-X) and top (+Z), wound anticlockwise
    quad([-hw, hd, -hh], [-hw, hd, hh], [hw, hd, hh], [hw, hd, -hh])
    quad([hw, -hd, -hh], [hw, hd, -hh], [hw, hd, hh], [hw, -hd, hh])
    quad([-hw, -hd, -hh], [-hw, -hd, hh], [-hw, hd, hh], [-hw, hd, -hh])
    quad([-hw, -hd, hh], [hw, -hd, hh], [hw, hd, hh], [-hw, hd, hh])

    const geometry = new BufferGeometry()
    geometry.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(positions), 3)
    )
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()
    return geometry
  }
}
