import {
  BufferGeometry,
  InstancedMesh,
  Material,
  Matrix4,
  Vector3,
} from "three"

/**
 * The flat shadow circle under every ball, drawn as one instanced mesh.
 * Owned by the Table (it knows the ball count and puts the mesh in the scene
 * before the ball meshes); each BallMesh writes its own slot on every move.
 * Geometry and material stay owned by the BallMesh statics, so this class
 * never disposes them.
 */
export class BallShadows {
  readonly mesh: InstancedMesh
  private readonly matrix = new Matrix4()

  constructor(geometry: BufferGeometry, material: Material, count: number) {
    this.mesh = new InstancedMesh(geometry, material, count)
    // One bounding sphere covers the whole table, so per-instance culling
    // would cost more than it saves.
    this.mesh.frustumCulled = false
    this.mesh.name = "ballShadows"
  }

  /** Place one shadow. Positions are world space, like the ball positions. */
  setSlot(index: number, pos: Vector3) {
    this.mesh.setMatrixAt(
      index,
      this.matrix.makeTranslation(pos.x, pos.y, pos.z)
    )
  }

  /** Upload the matrices once per frame, after every ball has moved. */
  commit() {
    this.mesh.instanceMatrix.needsUpdate = true
  }
}
