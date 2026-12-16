import * as T from 'three'
import { scarLimit, type SurfaceHit } from './level'
import type { Game } from './game'

// Only intersect the solid scene once per discharge. Ignore translucent effects and props
// that move on the conveyor. The gate carries its scars with it as it rises.
export function trace(game: Game, solids: T.Mesh[], door: T.Group): SurfaceHit | undefined {
  const ray = new T.Raycaster(
    new T.Vector3(game.player.x, 1.55 + game.bob, -game.player.y),
    new T.Vector3(Math.sin(game.yaw), Math.tan(game.pitch), -Math.cos(game.yaw)).normalize(),
  )
  const hit = ray.intersectObjects(
    solids.filter((mesh) => mesh.visible),
    false,
  )[0]
  if (!hit?.face) return
  const { object, point, face, distance } = hit
  return {
    distance,
    point: point.toArray(),
    normal: face.normal.clone().transformDirection(object.matrixWorld).toArray(),
    doorLift: object.parent === door ? door.position.y : undefined,
    fixture: object.userData.fixture,
    crate: object.userData.crate,
  }
}

const forward = new T.Vector3(0, 0, 1)
const fragmentCount = 32
export class Impacts {
  private stamp = new T.Object3D()
  private normal = new T.Vector3()
  private decals = new Map<number, T.InstancedMesh>()
  private shards = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial(),
    fragmentCount * 5,
  )
  private color = new T.Color()

  constructor(scene: T.Scene, gore: T.Texture) {
    for (const cell of [0, 3, 5, 6, 8]) {
      const map = gore.clone()
      map.repeat.set(1 / 3, 1 / 3)
      map.offset.set((cell % 3) / 3, 1 - (Math.floor(cell / 3) + 1) / 3)
      const mesh = new T.InstancedMesh(
        new T.PlaneGeometry(),
        new T.MeshBasicMaterial({
          map,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          color: cell === 6 ? 0x6f575b : 0xffffff,
        }),
        scarLimit,
      )
      mesh.frustumCulled = false
      mesh.count = 0
      this.decals.set(cell, mesh)
      scene.add(mesh)
    }
    this.shards.frustumCulled = false
    scene.add(this.shards)
  }
  draw(game: Game, lift: number) {
    const stamp = this.stamp
    for (const mesh of this.decals.values()) mesh.count = 0
    for (const mark of game.scars) {
      const mesh = this.decals.get(mark.cell)!
      const n = this.normal.fromArray(mark.normal)
      stamp.position.fromArray(mark.point).addScaledVector(n, 0.009)
      if (mark.doorLift !== undefined) stamp.position.y += lift - mark.doorLift
      stamp.quaternion.setFromUnitVectors(forward, n)
      stamp.rotateZ(mark.cell === 0 ? 0 : mark.at * 13)
      const size =
        mark.size *
        (mark.cell === 6 ? 1 : 0.48 + 0.52 * T.MathUtils.smoothstep(game.time - mark.at, 0, 0.85))
      stamp.scale.setScalar(size)
      stamp.updateMatrix()
      mesh.setMatrixAt(mesh.count++, stamp.matrix)
    }
    for (const mesh of this.decals.values()) if (mesh.count) mesh.instanceMatrix.needsUpdate = true

    // Ballistic fragments use the simulation clock so pausing freezes every droplet.
    const shards = this.shards
    shards.count = 0
    for (const burst of game.bursts) {
      const t = game.time - burst.at
      const wet = burst.cell !== 6
      const large = burst.size > 1.2
      const [x, y, z] = burst.point
      for (let i = 0; i < fragmentCount; i++) {
        const a = i * 2.4 + burst.at
        const r = (0.65 + (i % 7) * 0.49) * t
        const h = y + t * (1.4 + (i % 5)) - 8 * t * t
        const floor = 0.035 + Math.max(0, -h) * Math.exp(-t * 6)
        stamp.position.set(
          x + r * Math.sin(a) + burst.normal[0] * t,
          Math.max(h, floor),
          z + r * Math.cos(a) + burst.normal[2] * t,
        )
        stamp.rotation.set(a + 7 * t, i - t * 6, t * 9)
        const scale = (large ? 0.085 : 0.036) * (1 - t / 1.2) * (1 + (i % 3) * 0.32)
        stamp.scale.set(scale, scale * (wet ? 1.4 : 2.45), scale * 0.57)
        stamp.updateMatrix()
        shards.setMatrixAt(shards.count, stamp.matrix)
        this.color.set(wet ? (i % 5 === 0 ? 0xffb7a1 : 0xbc0624) : i % 2 ? 0xffb947 : 0xff5421)
        shards.setColorAt(shards.count++, this.color)
      }
    }
    if (shards.count) {
      shards.instanceMatrix.needsUpdate = true
      shards.instanceColor!.needsUpdate = true
    }
  }
}
