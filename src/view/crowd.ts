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

/**
 * Tiered stands that stand in for the room in arena mode: the floor the table
 * stands on, three rows of risers and an instanced seated crowd of spectators,
 * all facing the table.
 *
 * Seating is solved around the configured table, so the arena is the right size
 * for any rule or `?tableSize=`. The seat count defaults to
 * `defaultSpectators`; the measurements below are tuned here, and the crowd is
 * clamped to what the tiers hold rather than growing more rows than a stand
 * would have.
 *
 * The crowd only moves while a cheer runs, which `cheer()` starts and the
 * render update ticks with `update()`, so idle frames cost a guard and the
 * instance matrices are never rewritten while a shot is live.
 */
export class Crowd {
  // Layout knobs, in metres. Tune these; callers only choose how many people.
  private static readonly defaultSpectators = 135
  private static readonly floorZ = -0.55
  private static readonly frontRow = R * 80
  private static readonly tiers = 3
  // Height of the first tread over the arena floor, then the rise and tread
  // depth of each further row.
  private static readonly firstRowHeight = 0.41
  private static readonly tierHeight = 0.36
  private static readonly tierDepth = 0.4
  private static readonly minPitch = R * 12.5
  // Random figure scale; widths and heights draw between this and 0.88.
  private static readonly maxSize = 0.7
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

  constructor(spectators: number = Crowd.defaultSpectators) {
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
      this.phases[i] = Math.random() * Math.PI * 2
      this.speeds[i] = 10 + Math.random() * 6
    }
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
      // Shuffle the slots, then leave the first ones standing empty.
      const order = Array.from({ length: count }, (_, i) => i)
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[order[i], order[j]] = [order[j], order[i]]
      }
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
          scaleW: 0.88 + Math.random() * spread,
          scaleH: 0.88 + Math.random() * spread,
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
      const color = new Color()
      for (let i = 0; i < this.placed; i++) {
        bodies.setColorAt(
          i,
          color.setHex(
            shirtPalette[Math.floor(Math.random() * shirtPalette.length)]
          )
        )
        heads.setColorAt(
          i,
          color.setHex(
            skinPalette[Math.floor(Math.random() * skinPalette.length)]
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

  /** Start the celebration. It loops until `stopCheer()`.
   * Calling it again while one runs restarts it. */
  cheer(): void {
    this.cheering = true
    this.elapsed = 0
  }

  /** End the celebration and put everyone back in their seat. */
  stopCheer(): void {
    if (!this.cheering) return
    this.cheering = false
    this.elapsed = 0
    this.seatAll()
  }

  get isCheering(): boolean {
    return this.cheering
  }

  /**
   * Advance an active cheer. `View.update` ticks this every frame. A cheer loops
   * for as long as it is on, so the envelope returns to zero at each lap and the
   * crowd never pops.
   */
  update(elapsed: number): void {
    const bodies = this.bodies
    const heads = this.heads
    if (!this.cheering || !bodies || !heads) return

    this.elapsed = (this.elapsed + elapsed) % Crowd.cheerDuration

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

  /**
   * Arena floor as one vertex-coloured, single-draw-call mesh: the dark floor
   * with the table footprint cut out, so the void under the table reads as its
   * shadow, and a red carpet ring around the hole that marks the floorline.
   */
  private floorMesh(tournament: boolean): Mesh {
    const outer =
      Crowd.frontRow + Crowd.tiers * Crowd.tierDepth + Crowd.tierDepth * 2
    const half = TableGeometry.X + outer
    const tint = new Color()
    const positions: number[] = []
    const colors: number[] = []

    const rect = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      z: number,
      hex: number
    ) => {
      tint.setHex(hex)
      const corners = [
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y0],
        [x1, y1],
        [x0, y1],
      ]
      for (const [x, y] of corners) {
        positions.push(x, y, z)
        colors.push(tint.r, tint.g, tint.b)
      }
    }

    // The hole is the table's footprint plus 0.15 m per side for the cushions and
    // rails beyond the bed, so it follows the 6 ft and 10 ft tables.
    const holeX = TableGeometry.X + 0.15
    const holeY = TableGeometry.Y + 0.15
    const floorHex = tournament ? 0x000000 : 0x14171f

    // Floor around the hole: two full-width strips plus the side strips.
    rect(-half, holeY, half, half, Crowd.floorZ, floorHex)
    rect(-half, -half, half, -holeY, Crowd.floorZ, floorHex)
    rect(-half, -holeY, -holeX, holeY, Crowd.floorZ, floorHex)
    rect(holeX, -holeY, half, holeY, Crowd.floorZ, floorHex)

    // Carpet: the hole scaled up by `carpetWidth` on every side. It is lifted a
    // hair off the floor so the two coplanar surfaces cannot z-fight.
    const carpetWidth = 0.7
    const cx = holeX + carpetWidth
    const cy = holeY + carpetWidth
    const carpetZ = Crowd.floorZ + 0.005
    rect(-cx, holeY, cx, cy, carpetZ, 0x3b1219)
    rect(-cx, -cy, cx, -holeY, carpetZ, 0x3b1219)
    rect(-cx, -holeY, -holeX, holeY, carpetZ, 0x3b1219)
    rect(holeX, -holeY, cx, holeY, carpetZ, 0x3b1219)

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
