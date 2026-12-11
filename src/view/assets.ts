import {
  Mesh,
  TextureLoader,
  RepeatWrapping,
  Float32BufferAttribute,
  BufferGeometry,
  Group,
  CanvasTexture,
  SRGBColorSpace,
} from "three"
import { RuleFactory } from "../controller/rules/rulefactory"
import { importGltf } from "../utils/gltf"
import { Rules } from "../controller/rules/rules"
import { Sound } from "./sound"
import { TableMesh } from "./tablemesh"
import { TableGeometry } from "./tablegeometry"
import { Room } from "./room"
import { Crowd } from "./crowd"
import { Session } from "../network/client/session"

type TableCustomization = {
  texturePath?: string
  textureRepeatU?: number
  textureRepeatV?: number
  clothTextureColor?: number
  clothColor?: number
  cushionColor?: number
  clothshadeColor?: number
  gridLineColor?: number
}

export class Assets {
  private static readonly tableCustomizations: Record<
    string,
    TableCustomization
  > = {
    threecushion: {
      texturePath: "assets/wave.jpg",
      textureRepeatU: 1,
      textureRepeatV: 2,
      clothColor: 0xdac39e,
      cushionColor: 0xba934e,
      clothshadeColor: 0x896e42,
    },
    eightball6: {
      clothTextureColor: 0x8e24aa,
      clothColor: 0xffffff,
      cushionColor: 0x8e24aa,
      clothshadeColor: 0x5e1675,
      gridLineColor: 0x5e1675,
    },
    nineball6: {
      clothTextureColor: 0x1895a3,
      clothColor: 0xffffff,
      cushionColor: 0x1895a3,
      clothshadeColor: 0x0e5063,
      gridLineColor: 0x0e5063,
    },
    eightball: {
      clothTextureColor: 0x9b2226,
      clothColor: 0xffffff,
      cushionColor: 0x9b2226,
      clothshadeColor: 0x5e1518,
      gridLineColor: 0x5e1518,
    },
  }

  private static readonly clothTextureCache: Map<number, CanvasTexture> =
    new Map()

  ready
  rules: Rules
  background: Group
  room?: Room
  crowd?: Crowd
  table: Mesh

  sound: Sound
  readonly ruletype

  constructor(ruletype) {
    this.ruletype = ruletype
    this.rules = RuleFactory.create(ruletype, null)
    this.rules.tableGeometry()
  }

  get gridLineColor(): number | undefined {
    const tableSize = this.tableSizeFromUrl()
    const cfg = this.tableCustomizationForSize(tableSize)
    return cfg?.gridLineColor
  }

  loadFromWeb(ready) {
    this.ready = ready
    this.sound = new Sound(true, this.rules.rulename)
    if (Session.getInstance().tournamentId) {
      this.crowd = new Crowd()
      this.background = this.crowd.generateRoom()
    } else {
      this.room = new Room()
      this.background = this.room.generateRoom()
    }
    importGltf(this.rules.asset, (m) => {
      this.rules.scaleTableModel?.(m.scene)
      const cfg = this.tableCustomizationForSize(this.tableSizeFromUrl())
      if (cfg) {
        this.customizeTableScene(m.scene, cfg)
      }
      this.table = m.scene
      TableMesh.mesh = m.scene.children[0]
      this.done()
    })
  }

  createLocal(withRoom = false) {
    this.sound = new Sound(false)
    TableMesh.mesh = new TableMesh().generateTable(TableGeometry.hasPockets)
    this.table = TableMesh.mesh
    if (withRoom) {
      this.room = new Room()
      this.background = this.room.generateRoom()
    }
  }

  static localAssets(ruletype = "") {
    const assets = new Assets(ruletype)
    assets.createLocal()
    return assets
  }

  private tableSizeFromUrl(): number {
    const urlParams = new URLSearchParams(globalThis.location?.search ?? "")
    return parseFloat(urlParams.get("tableSize") || "10")
  }

  private tableCustomizationForSize(
    tableSize: number
  ): TableCustomization | undefined {
    if (tableSize === 10) return undefined
    if (tableSize === 6) {
      return Assets.tableCustomizations[`${this.ruletype}6`]
    }
    if (tableSize === 5) {
      return Assets.tableCustomizations.threecushion
    }
    return Assets.tableCustomizations[this.ruletype]
  }

  private customizeTableScene(scene, cfg: TableCustomization): void {
    this.applyClothColors(scene, cfg)

    // Apply cloth texture: procedural solid color, or loaded from file
    if (cfg.clothTextureColor !== undefined) {
      this.applyCloth(scene, Assets.clothTexture(cfg.clothTextureColor), cfg)
      return
    }
    if (cfg.texturePath === undefined) return
    new TextureLoader().load(
      cfg.texturePath,
      (texture) => {
        this.applyCloth(scene, texture, cfg)
      },
      undefined,
      () => console.warn("Failed to load table cloth texture")
    )
  }

  /** Recolour the cushions and the shadow band between cloth and cushions. */
  applyClothColors(scene, cfg: TableCustomization = {}): void {
    scene.traverse((child) => {
      if (!child.isMesh) return
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material]
      for (const mat of materials) {
        const name = mat.name?.toLowerCase() ?? ""
        if (name.includes("clothshade")) {
          if (cfg.clothshadeColor === undefined) continue
          mat.color.set(cfg.clothshadeColor)
          mat.needsUpdate = true
        } else if (name.includes("cushion")) {
          if (cfg.cushionColor === undefined) continue
          mat.color.set(cfg.cushionColor)
          mat.needsUpdate = true
        }
      }
    })
  }

  /**
   * Put a texture on the cloth. Models ship the cloth without usable UVs (and
   * the planar fix only covers the model's long axis), so the repeat has to
   * stretch V to fill the image - hence the textureRepeatV in the configs.
   * Shared by the size customisations and the ?image= reveal.
   */
  applyCloth(scene, texture, cfg: TableCustomization = {}): void {
    this.fixClothUVsInScene(scene)
    this.applyClothTexture(scene, texture, cfg)
  }

  /** Cloth meshes the model ships without usable UVs get planar ones. */
  private fixClothUVsInScene(scene): void {
    scene.traverse((child) => {
      if (!child.isMesh) return
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material]
      for (const mat of materials) {
        const name = mat.name?.toLowerCase() ?? ""
        if (name.includes("clothshade") || !name.includes("cloth")) continue
        this.fixClothUVs(child)
      }
    })
  }

  private static clothTexture(color: number): CanvasTexture {
    const cached = Assets.clothTextureCache.get(color)
    if (cached) return cached

    const canvas = document.createElement("canvas")
    canvas.width = 16
    canvas.height = 16
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.fillStyle = `#${color.toString(16).padStart(6, "0")}`
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    Assets.clothTextureCache.set(color, texture)
    return texture
  }

  private applyClothTexture(scene, texture, cfg: TableCustomization): void {
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set(cfg.textureRepeatU ?? 1, cfg.textureRepeatV ?? 1)
    scene.traverse((child) => {
      if (!child.isMesh) return
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material]
      for (const mat of materials) {
        if (mat.name?.toLowerCase() === "cloth") {
          mat.map = texture
          mat.color.set(cfg.clothColor)
          mat.needsUpdate = true
        }
      }
    })
  }

  /** Gives the cloth usable UVs when the model ships without them. */
  private fixClothUVs(mesh): void {
    const geometry = mesh.geometry as BufferGeometry
    if (!geometry) return
    if (geometry.attributes.uv && !this.uvsAreCollapsed(geometry)) return
    this.generatePlanarUVs(geometry)
  }

  private uvsAreCollapsed(geometry: BufferGeometry): boolean {
    const uv = geometry.attributes.uv
    if (!uv) return false
    const u0 = uv.getX(0)
    const v0 = uv.getY(0)
    for (let i = 1; i < uv.count; i++) {
      if (uv.getX(i) !== u0 || uv.getY(i) !== v0) return false
    }
    return true
  }

  private generatePlanarUVs(geometry: BufferGeometry): void {
    const pos = geometry.attributes.position
    const count = pos.count

    let minX = Infinity,
      maxX = -Infinity
    let minY = Infinity,
      maxY = -Infinity

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }

    const rangeX = maxX - minX
    const rangeV = maxY - minY
    const scale = Math.max(rangeX, rangeV)

    const uvs = new Float32Array(count * 2)
    for (let i = 0; i < count; i++) {
      uvs[i * 2] = (pos.getX(i) - minX) / scale
      uvs[i * 2 + 1] = (pos.getY(i) - minY) / scale
    }

    geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2))
  }

  private done() {
    if (this.background && this.table) {
      this.ready()
    }
  }
}
