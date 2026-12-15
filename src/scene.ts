import { BridgeLighting, ashField } from './lighting'
import { attacks } from './encounters'
import { registers } from './census'
import { fixtures } from './level'
import { prop, bake } from './models'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { altar, frame, gate, type Game } from './game'
import clips from './clips.json' with { type: 'json' }

const images = import.meta.glob<string>(
  ['./assets/*.webp', '!./assets/{eclipse,faces,pulsar}.webp'],
  { eager: true, import: 'default' },
)
const grids: Record<string, number> = {
  architecture: 3,
  gore: 3,
  props: 4,
  unfinished: 4,
  penitent: 4,
  custodian: 4,
  effects: 8,
}
const { PI, sin, cos } = Math

function selectCell(texture: THREE.Texture, grid: number, index: number) {
  texture.repeat.set(1 / grid, 1 / grid)
  texture.offset.set((index % grid) / grid, 1 - (Math.floor(index / grid) + 1) / grid)
}

function softDisc() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'white')
  gradient.addColorStop(0.5, 'rgba(255,255,255,.45)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

export class Causeway {
  private lighting = new BridgeLighting()
  private ash = ashField()
  private danger = new THREE.Mesh(
    new THREE.RingGeometry(1.98, 2.15, 64),
    new THREE.MeshBasicMaterial({
      color: 0xff2424,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  )
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(64, 1, 0.04, 85)
  private maps: Record<string, THREE.Texture> = {}
  private door = new THREE.Group()
  private disc = softDisc()
  private windows?: THREE.MeshBasicMaterial
  private flames: THREE.Vector2[] = []
  private pickups = new Map<THREE.Vector2, THREE.Mesh>()
  private pickupModels = new Map<number, THREE.BufferGeometry>()
  private propMaterial!: THREE.MeshBasicMaterial
  private tanks: THREE.Vector2[] = []
  private lights: THREE.Sprite[] = []
  private sprites: THREE.Sprite[] = []
  private frames = new Map<string, THREE.Texture>()
  private shadows: THREE.Mesh[] = []
  private used = 0
  private shadowCount = 0

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    this.scene.fog = new THREE.FogExp2(0x540d2b, 0.041)
    this.danger.rotateX(-PI / 2)
    this.scene.add(this.door, this.danger, this.ash.mesh)
    this.resize()
  }

  resize() {
    const scale = Math.min(1.5, devicePixelRatio, 1440 / innerWidth, 860 / innerHeight)
    this.renderer.setSize(innerWidth * scale, innerHeight * scale, false)
    this.camera.aspect = innerWidth / innerHeight
    this.camera.updateProjectionMatrix()
  }

  async load() {
    const loader = new THREE.TextureLoader()
    await Promise.all(
      Object.entries(images).map(async ([path, url]) => {
        const name = path.split('/').pop()!.split('.')[0]
        const map = await loader.loadAsync(url)
        map.colorSpace = THREE.SRGBColorSpace
        map.magFilter = THREE.NearestFilter
        map.minFilter = THREE.NearestMipmapLinearFilter
        map.wrapS = map.wrapT = THREE.MirroredRepeatWrapping
        this.maps[name] = map
      }),
    )
    this.scene.background = this.maps.vista
    this.buildBridge()
    this.scene.traverse((object) => {
      if (
        object instanceof THREE.Mesh &&
        object.material instanceof THREE.MeshBasicMaterial &&
        !object.material.transparent
      ) {
        this.lighting.apply(object.material)
      }
    })
  }

  private buildBridge() {
    // Bake the atlas UVs and transforms once, then draw one mesh per surface material.
    const batches = new Map<string, THREE.PlaneGeometry[]>()
    const panel = (
      name: string,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      angle = 0,
      index = 0,
      u = 1,
      v = 1,
      flat = false,
      parent: THREE.Object3D = this.scene,
    ) => {
      const plane = new THREE.PlaneGeometry(w, h)
      const grid = grids[name] ?? 1
      const uv = plane.getAttribute('uv')
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(
          i,
          ((index % grid) + uv.getX(i) * u) / grid,
          (grid - 1 - Math.floor(index / grid) + uv.getY(i) * v) / grid,
        )
      }
      if (flat) plane.rotateX(-PI / 2)
      plane.rotateY(angle).translate(x, y, -z)
      const key = parent === this.door ? 'door:' + name : name
      if (!batches.has(key)) batches.set(key, [])
      batches.get(key)!.push(plane)
    }
    const stone: THREE.BufferGeometry[] = []
    const props: THREE.BufferGeometry[] = []
    function block(x: number, y: number, z: number, w: number, h: number, d: number, tilt = 0) {
      const box = new THREE.BoxGeometry(w, h, d)
      const { uv, normal } = box.attributes
      for (let i = 0; i < uv.count; i++) {
        const width = normal.getX(i) ? d : w
        const height = normal.getY(i) ? d : h
        uv.setXY(i, (uv.getX(i) * width) / 2.8, (uv.getY(i) * height) / 2.8)
      }
      stone.push(box.rotateX(tilt).translate(x, y, -z))
    }
    for (const { pos } of registers) {
      block(pos.x, 0.52, pos.y, 0.98, 1.04, 0.85)
      block(pos.x, 1.04, pos.y, 1.35, 0.14, 1.04)
      panel('props', pos.x, 1.75, pos.y, 1.6, 1.6, 0, 7)
    }
    for (const item of fixtures) {
      const { index, size, x, z } = item
      const angle = index === 2 ? 0 : -Math.sign(x) * (index === 9 ? 1.16 : 0.64)
      const base = index === 9 ? 0.14 : index === 2 ? 0.07 : 0.02
      props.push(
        prop(index, size)
          .rotateY(angle)
          .translate(x, -size * base, -z),
      )
      if (index === 4) this.tanks.push(new THREE.Vector2(x, z))
    }
    panel('pavers', 0, 0, 21, 12, 54, 0, 0, 4, 18, true)
    for (const side of [-1, 1]) {
      const ends = new Set<number>()
      const edge = side * 6
      panel('grate', side * 4.85, 0.008, 21, 1.25, 54, 0, 0, 1, 38, true)
      block(edge, 0.31, 21, 0.55, 0.62, 54)
      block(edge, 0.64, 21, 0.72, 0.12, 54)
      for (let z = -6; z < 48; z += 6) {
        panel('architecture', edge * 0.99, 1.3, z + 3, 6, 1.85, PI / 2, 2)
        if (
          (side < 0 && [6, 12, 30, 42].includes(z)) ||
          (side > 0 && [-6, 12, 30, 42].includes(z))
        ) {
          panel('chapel', edge, 3.25, z + 3, 6, 6, PI / 2)
          block(edge + side * 0.76, 4.5, z + 3, 1.5, 9, 6)
          // Projecting sills, jambs and the two pitched ribs of the window surround.
          block(edge, 1, z + 3, 0.82, 0.24, 4.5)
          block(edge, 6.36, z + 3, 0.75, 0.36, 6)
          for (const direction of [-1, 1]) {
            block(edge, 2.55, z + 3 + direction * 1.58, 0.55, 3.3, 0.34)
            block(edge, 5.06, z + 3 + direction * 0.79, 0.54, 2.56, 0.3, direction * 0.68)
          }
          for (const end of [z, z + 6]) {
            if (ends.has(end)) continue
            ends.add(end)
            block(edge + side * 1.55, 4.5, end, 3.1, 9, 0.65)
            panel('architecture', edge + side * 1.65, 5.8, end - 0.34, 3.3, 4.8, 0, 3)
          }
        }
        const large = z % 12 === 0
        const height = large ? 8.8 : 5.1
        block(edge, height / 2, z, 0.76, height, 0.78)
        for (const y of [0.34, height * 0.74, height - 0.2]) block(edge, y, z, 1.12, 0.36, 1.12)
        panel('architecture', edge, height / 2, z - 0.41, large ? 4.3 : 2.7, height, 0, 1)
        props.push(prop(0, 2.25).translate(side * 5.15, -0.045, -z - 3))
        const light = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.disc,
            color: 0xff5722,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        )
        light.position.set(side * 4.91, 1.56, -(z + 3) + 0.39)
        light.scale.setScalar(2.55)
        this.flames.push(new THREE.Vector2(side * 5.1, z + 2.9))
        this.lights.push(light)
        this.scene.add(light)
        const pool = new THREE.Mesh(
          new THREE.PlaneGeometry(4, 4),
          new THREE.MeshBasicMaterial({
            map: this.disc,
            color: 0xd84814,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        )
        pool.position.set(side * 5.1, 0.035, -z - 3)
        pool.rotateX(-PI / 2)
        this.scene.add(pool)
      }
      for (const z of [-5.5, gate, 47.6]) {
        block(side * 4.65, 3, z, 3.3, 6, 1.1)
        block(side * 3.25, 3.25, z, 0.74, 6.5, 1.6)
        panel('architecture', side * 4.68, 3.45, z - 0.57, 2.6, 4.8, 0, 3)
      }
    }
    for (const z of [-5.5, gate, 47.6]) {
      panel('architecture', 0, 4.65, z - 0.82, 12, 9.4)
      panel('airlock', 0, 3, z, 6.1, 6, 0, 0, 1, 1, false, z === gate ? this.door : this.scene)
    }
    panel('architecture', 0, 3, gate - 0.09, 2.4, 2.4, 0, 7, 1, 1, false, this.door)
    for (const [x, z, i, size] of [
      [-1.7, 3.4, 5, 2.4],
      [1.4, 8, 3, 3],
      [-2, 15, 4, 2.3],
      [0, 20, 3, 3],
      [2, 30, 8, 3],
      [-1.5, 38, 1, 3],
      [0, 44, 5, 3],
    ]) {
      panel('gore', x, 0.02, z, size, size, 0, i, 1, 1, true)
    }
    for (const [x, z, i, size] of [
      [-2.95, 4.2, 8, 1.55],
      [-3.2, 16.6, 10, 1.6],
      [-3.5, 33, 8, 2],
    ]) {
      panel('props', x, 0.035, z, size, size, 0, i, 1, 1, true)
    }
    props.push(prop(6, 3.2).translate(0, -0.11, -altar))
    panel('props', 0, 2.21, altar, 3.2, 1.73, 0, 6, 1, 0.54)
    const candles = batches.get('props')!.at(-1)!
    const uv = candles.getAttribute('uv')
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) + 0.46 / 4)
    this.propMaterial = new THREE.MeshBasicMaterial({ map: this.maps.props, vertexColors: true })
    this.scene.add(new THREE.Mesh(bake(props), this.propMaterial))
    this.scene.add(
      new THREE.Mesh(
        bake(stone),
        new THREE.MeshBasicMaterial({
          map: this.maps.masonry,
          vertexColors: true,
          color: 0xe3c9d7,
        }),
      ),
    )
    for (const [key, planes] of batches) {
      const name = key.replace('door:', '')
      const material = new THREE.MeshBasicMaterial({
        map: this.maps[name],
        side: THREE.DoubleSide,
        alphaTest: 0.23,
        color: grids[name] ? 0xffffff : 0xd8bfcf,
      })
      if (name === 'chapel') this.windows = material
      const mesh = new THREE.Mesh(mergeGeometries(planes), material)
      ;(key.startsWith('door:') ? this.door : this.scene).add(mesh)
      planes.forEach((plane) => plane.dispose())
    }
  }

  // Reuse sprites and their texture views between effects, encounters and retries.
  private sprite(key: string, index: number, pos: THREE.Vector2, y: number, size: number) {
    let sprite = this.sprites[this.used++]
    if (!sprite) {
      sprite = new THREE.Sprite(new THREE.SpriteMaterial({ alphaTest: 0.08 }))
      this.scene.add(sprite)
      this.sprites.push(sprite)
    }
    const id = key + index
    let map = this.frames.get(id)
    if (!map) {
      map = this.maps[key].clone()
      selectCell(map, grids[key], index)
      this.frames.set(id, map)
    }
    sprite.material.map = map
    sprite.material.rotation = 0
    sprite.visible = true
    sprite.position.set(pos.x, y, -pos.y)
    sprite.scale.setScalar(size)
    sprite.material.color.set(0xffffff)
    return sprite
  }

  private shadow(pos: THREE.Vector2, size: number) {
    let mesh = this.shadows[this.shadowCount++]
    if (!mesh) {
      mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(),
        new THREE.MeshBasicMaterial({
          color: 0x08010e,
          map: this.disc,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        }),
      )
      mesh.rotateX(-PI / 2)
      this.scene.add(mesh)
      this.shadows.push(mesh)
    }
    mesh.visible = true
    mesh.position.set(pos.x, 0.03, -pos.y)
    mesh.scale.set(size, size * 0.54, 1)
  }

  private pickup(
    pos: THREE.Vector2,
    index: number,
    size: number,
    height: number,
    rotation: number,
  ) {
    let model = this.pickups.get(pos)
    if (!model) {
      if (!this.pickupModels.has(index)) this.pickupModels.set(index, bake([prop(index, size)]))
      model = new THREE.Mesh(this.pickupModels.get(index), this.propMaterial)
      this.pickups.set(pos, model)
      this.scene.add(model)
    }
    model.position.set(pos.x, height, -pos.y)
    model.rotation.y = rotation
    this.shadow(pos, size)
  }

  draw(game: Game) {
    const { time, yaw, pitch, player } = game
    this.lighting.update(game)
    this.ash.clock.value = time
    this.camera.position.set(player.x, 1.55 + game.bob, -player.y)
    this.camera.fov = 64 + game.velocity.length() * 0.32 + game.flash * 0.75
    this.camera.updateProjectionMatrix()
    this.camera.rotation.set(
      pitch + game.flash * 0.019,
      -yaw,
      game.damage * 0.032 - game.lean,
      'YXZ',
    )
    const sky = this.maps.vista
    const width = Math.min(0.96, this.camera.aspect * 0.43)
    sky.repeat.set(width, 0.92)
    sky.offset.set(0.5 - width / 2 + yaw / PI, 0.125 + pitch * 0.69)
    sky.offset.x += 0.005 * sin(time * 0.38)
    const pulse = 0.5 + 0.5 * sin(time * 2.6)
    if (this.windows) this.windows.color.setRGB(0.66 + 0.66 * pulse, 0.51 + 0.12 * pulse, 0.63)
    this.door.position.y = THREE.MathUtils.smootherstep(game.gateLift, 0, 1) * 6.2
    this.lights.forEach(
      (light, i) =>
        (light.material.opacity = 0.52 + 0.13 * sin(i + time * 8) + 0.07 * cos(time * 17 + i)),
    )
    this.shadowCount = this.used = 0
    for (const [i, { pos }] of registers.entries()) {
      if (!game.records.includes(i))
        this.sprite('effects', frame(clips.effects.portal, time), pos, 2.8, 0.83 + 0.08 * pulse)
    }
    const boss = game.boss
    this.danger.visible = boss.health > 0 && boss.attack > 0 && boss.pattern === 'rupture'
    if (this.danger.visible) {
      this.danger.position.set(boss.aim.x, 0.08, -boss.aim.y)
      this.danger.material.opacity = 0.73 + 0.25 * sin(time * 23)
    }
    for (const foe of game.enemies) {
      const { health, death, hurt, attack, age, pos, size, kind } = foe
      const actor = clips.unfinished
      const anticipation = attack > 0 ? 1 - attack / attacks[foe.pattern].windup : 0
      const gait = foe.stride * 0.62
      const moving = foe.velocity.length() > 0.18
      const index = !health
        ? frame(actor.death, death)
        : hurt > 0
          ? frame(actor.hurt, 0.22 - hurt)
          : attack > 0
            ? frame(actor.attack, anticipation * 0.32)
            : moving
              ? frame(actor.move, gait)
              : frame(actor.idle, Math.max(0, age) + Math.abs(foe.seed))
      this.shadow(pos, size)
      const float = health && foe === game.boss ? 0.52 + sin(time * 3) * 0.19 : -0.035
      const sprite = this.sprite(kind, index, pos, size * 0.5 + float, size)
      if (health) {
        const lift = moving ? Math.abs(sin((gait * PI) / 0.21)) * 0.055 : 0
        const breath = sin(time * 3 + foe.seed) * 0.012
        const stretch = breath + 0.055 * sin(anticipation * PI) - hurt * 0.26
        sprite.scale.y = size * (1 + stretch)
        sprite.position.y += lift + size * stretch * 0.5
        sprite.material.rotation = sin((gait * PI) / 0.21) * 0.026 * (moving ? 1 : 0) - hurt * 0.24
        if (attack > 0)
          sprite.material.color.setRGB(
            1 + anticipation * 1.7,
            1 - 0.4 * anticipation,
            1 - 0.4 * anticipation,
          )
      }
      if (hurt > 0.14) sprite.material.color.setRGB(2, 0.65, 0.65)
      if (attack > 0 && kind !== 'unfinished') {
        this.sprite(
          'effects',
          frame(clips.effects.plasma, time % 0.44),
          pos.clone().lerp(player, 0.08),
          1.6,
          1.45,
        )
      }
    }
    for (const [pos, model] of this.pickups) {
      if (!game.crates.includes(pos) && !game.cells.includes(pos) && !game.kits.includes(pos)) {
        this.scene.remove(model)
        this.pickups.delete(pos)
      }
    }
    for (const pos of game.crates) this.pickup(pos, 1, 1.8, -0.07, 0)
    for (const pos of game.cells)
      this.pickup(pos, 14, 0.88, 0.25 + 0.13 * sin(time * 3 + pos.x), time * 1.7)
    for (const pos of game.kits)
      this.pickup(pos, 12, 1.15, 0.24 + 0.08 * sin(time * 3), 0.35 * sin(time * 2))
    for (const pos of this.tanks) {
      const front = pos.clone().lerp(player, 0.82 / Math.max(0.82, pos.distanceTo(player)))
      this.sprite(
        'effects',
        frame(clips.effects.ash, (time + pos.y) % 1),
        front,
        1.65,
        1.7,
      ).material.color.setRGB(2, 0.12, 0.85)
    }
    for (const bolt of game.bolts) {
      for (let i = 0; i < 3; i++) {
        const trail = bolt.pos.clone().addScaledVector(bolt.velocity, -0.042 * i)
        this.sprite(
          'effects',
          frame(clips.effects.plasma, (time + i * 0.07) % 0.44),
          trail,
          1.45,
          1.4 - i * 0.4,
        )
      }
    }
    for (const effect of game.effects)
      this.sprite(
        'effects',
        frame(clips.effects[effect.kind], effect.age),
        effect.pos,
        effect.height,
        2.2,
      )
    if (game.phase === 'heart')
      this.sprite(
        'effects',
        frame(clips.effects.portal, time),
        new THREE.Vector2(0, altar - 0.1),
        2.4,
        2,
      )
    // Stagger the eight-frame effects so nearby fires never run in sync.
    for (const pos of this.flames) {
      if (pos.distanceToSquared(player) > 22 * 22) continue
      const t = time + pos.y * 0.17 + pos.x + 10
      this.sprite('effects', frame(clips.effects.cinders, t % 0.48), pos, 2.04, 1.36)
      this.sprite('effects', frame(clips.effects.ash, t % 1), pos, 2.7, 1.95)
    }
    for (let i = this.used; i < this.sprites.length; i++) this.sprites[i].visible = false
    for (let i = this.shadowCount; i < this.shadows.length; i++) this.shadows[i].visible = false
    this.renderer.render(this.scene, this.camera)
  }
}
