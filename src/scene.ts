import { buildVat } from './vat'
import type { Film } from './film'
import { Impacts, trace } from './impacts'
import { Factory } from './factory'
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
  [
    './assets/*.webp',
    '!./assets/{eclipse,faces,pulsar,architecture,chapel,pavers,vista,masonry}.webp',
  ],
  { eager: true, import: 'default' },
)
const grids: Record<string, number> = {
  gore: 3,
  props: 4,
  joined: 4,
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
  private factory!: Factory

  private pickups = new Map<THREE.Vector2, THREE.Mesh>()
  private pickupModels = new Map<number, THREE.BufferGeometry>()
  private propMaterial!: THREE.MeshBasicMaterial
  private jars = new Map<number, ReturnType<typeof buildVat>>()
  private breakables: THREE.Mesh[] = []
  private solids: THREE.Mesh[] = []
  private impacts!: Impacts
  trace = (game: Game) => trace(game, this.solids, this.door)

  private sprites: THREE.Sprite[] = []
  private frames = new Map<string, THREE.Texture>()
  private shadows: THREE.Mesh[] = []
  private used = 0
  private shadowCount = 0

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    this.scene.fog = new THREE.FogExp2(0x300f24, 0.036)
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
    this.factory = new Factory(this.scene, this.maps)
    this.buildBridge()
    this.scene.traverse((object) => {
      if (
        object instanceof THREE.Mesh &&
        !object.material.transparent &&
        !object.parent?.userData.moving &&
        !object.userData.decoration
      )
        this.solids.push(object)
    })
    this.impacts = new Impacts(this.scene, this.maps.gore)
    this.scene.traverse((object) => {
      if (
        object instanceof THREE.Mesh &&
        object.material instanceof THREE.MeshBasicMaterial &&
        !object.material.transparent &&
        !object.material.userData.emissive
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
      const key = name
      if (!batches.has(key)) batches.set(key, [])
      batches.get(key)!.push(plane)
    }
    const props: THREE.BufferGeometry[] = []
    for (const { pos } of registers) {
      for (const dir of [1, -1])
        panel('props', pos.x, 1.78, pos.y - dir * 0.41, 1.65, 1.54, dir === 1 ? 0 : PI, 7)
    }
    this.propMaterial = new THREE.MeshBasicMaterial({ map: this.maps.props, vertexColors: true })
    for (const [id, { index, size, x, z }] of fixtures.entries()) {
      const jar = index === 4 ? buildVat(size, this.propMaterial, this.ash.clock) : undefined
      if (jar) {
        this.jars.set(id, jar)
        jar.glass.userData.fixture = id
        this.solids.push(jar.glass)
        jar.skull.userData.decoration = true
      }
      const mesh = jar?.vat ?? new THREE.Mesh(bake([prop(index, size)]), this.propMaterial)
      mesh.rotation.y = index === 2 ? 0 : -Math.sign(x) * (index === 9 ? 1.16 : 0.64)
      mesh.position.set(x, -size * (index === 9 ? 0.14 : index === 2 ? 0.07 : 0.02), -z)
      mesh.userData.fixture = id
      this.breakables.push(mesh)
      this.scene.add(mesh)
    }
    const door = new THREE.Mesh(
      bake([new THREE.BoxGeometry(6.1, 5.6, 0.68)]),
      new THREE.MeshBasicMaterial({ map: this.maps.airlock, vertexColors: true }),
    )
    door.position.set(0, 2.8, -gate)
    this.door.add(door)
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
    props.push(prop(6, 3.2).translate(0, -0.11, -altar))

    this.scene.add(new THREE.Mesh(bake(props), this.propMaterial))
    for (const [name, planes] of batches) {
      const material = new THREE.MeshBasicMaterial({
        map: this.maps[name],
        side: THREE.DoubleSide,
        alphaTest: 0.23,
        color: grids[name] ? 0xffffff : 0xd8bfcf,
      })

      const mesh = new THREE.Mesh(mergeGeometries(planes), material)
      this.scene.add(mesh)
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
    sprite.material.opacity = 1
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

  draw(game: Game, film?: Film) {
    const { yaw, pitch, player } = game
    const time = game.time + (film?.time ?? 0)
    this.lighting.update(game, time)
    this.ash.clock.value = time
    // Avoid vertices exactly on the eye plane at the six-metre floor seams.
    this.camera.position.set(player.x, 1.55 + game.bob, -player.y - 0.002)
    this.camera.fov = 64 + game.velocity.length() * 0.32 + game.flash * 0.75
    this.camera.rotation.set(
      pitch + game.flash * 0.019,
      -yaw,
      game.damage * 0.032 - game.lean,
      'YXZ',
    )
    film?.position(this.camera)
    this.camera.updateProjectionMatrix()
    const pulse = 0.5 + 0.5 * sin(time * 2.6)
    this.factory.animate(time, this.camera.position)
    this.door.position.y = THREE.MathUtils.smootherstep(game.gateLift, 0, 1) * 6.2
    this.shadowCount = this.used = 0
    for (const [i, { pos }] of registers.entries()) {
      if (!game.records.includes(i))
        this.sprite('effects', frame(clips.effects.portal, time), pos, 2.8, 0.83 + 0.08 * pulse)
    }
    const ground = game.groundAttack
    this.danger.visible = !!ground
    if (ground) {
      this.danger.position.set(ground.aim.x, 0.084, -ground.aim.y)
      this.danger.material.opacity = 0.73 + 0.25 * sin(time * 23)
    }
    for (const foe of game.enemies) {
      const { health, death, hurt, attack, age, pos, size, kind } = foe
      const actor = clips.unfinished
      const anticipation = attack > 0 ? 1 - attack / attacks[foe.pattern].windup : 0
      const heavy = kind === 'joined'
      const gait = foe.stride * (heavy ? 0.32 : 0.52) + Math.abs(foe.seed % 0.42)
      const moving = foe.velocity.length() > 0.18
      const index = !health
        ? frame(actor.death, death)
        : hurt > 0
          ? frame(actor.hurt, 0.22 - hurt)
          : attack > 0
            ? frame(actor.attack, anticipation * 0.32)
            : moving
              ? frame(actor.move, gait)
              : frame(actor.idle, Math.max(0, age) + (film?.time ?? 0) + Math.abs(foe.seed))
      this.shadow(pos, size)
      const hover = foe === game.boss ? 0.52 : kind === 'penitent' ? 0.12 : 0
      const float = health && hover ? hover * (1 + 0.44 * sin(time * 3 + foe.seed)) : -0.035
      const sprite = this.sprite(kind, index, pos, size * 0.5 + float, size)
      if (health) {
        const step = sin((gait * PI) / 0.21)
        const lift = moving && !hover ? Math.abs(step) * (heavy ? 0.083 : 0.054) : 0
        const emerge = THREE.MathUtils.smoothstep(age, -1.1, -0.42)
        sprite.material.opacity = 0.18 + emerge * 0.82
        sprite.position.y -= 0.58 * (1 - emerge)
        const sway = cos((gait * PI) / 0.21) * (heavy ? 0.088 : 0.046)
        if (moving) {
          sprite.position.x += sway * cos(yaw)
          sprite.position.z += sway * sin(yaw)
        }
        if (kind === 'unfinished' && foe.size < 2.5) sprite.material.color.setRGB(1.26, 0.66, 0.61)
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
      if (health && attack > 0 && (kind === 'penitent' || kind === 'custodian')) {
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
        if (model.userData.crate !== undefined) this.solids = this.solids.filter((x) => x !== model)
        this.scene.remove(model)
        this.pickups.delete(pos)
      }
    }
    for (const [id, pos] of game.crates.entries()) {
      this.pickup(pos, 1, 1.8, -0.07, 0)
      const mesh = this.pickups.get(pos)!
      if (mesh.userData.crate === undefined) this.solids.push(mesh)
      mesh.userData.crate = id
    }
    this.impacts.draw(game, this.door.position.y)
    for (const pos of game.cells)
      this.pickup(pos, 14, 0.88, 0.25 + 0.13 * sin(time * 3 + pos.x), time * 1.7)
    for (const pos of game.kits)
      this.pickup(pos, 12, 1.15, 0.24 + 0.08 * sin(time * 3), 0.35 * sin(time * 2))
    for (const [id, mesh] of this.breakables.entries()) {
      const { x, z } = fixtures[id]
      const pos = new THREE.Vector2(x, z)
      mesh.visible = !game.broken.includes(id)
      const jar = this.jars.get(id)
      if (jar) {
        jar.glass.visible = mesh.visible
        jar.skull.visible = mesh.visible
        jar.skull.position.y = fixtures[id].size * (0.29 + 0.016 * sin(time * 1.61 + id))
        jar.skull.rotation.set(
          0.05 * sin(time * 1.4),
          0.24 * cos(time * 0.85 + id),
          0.14 * sin(time + id),
        )
      }
      if (!mesh.visible) continue
      this.shadow(pos, fixtures[id].size)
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
    for (let i = this.used; i < this.sprites.length; i++) this.sprites[i].visible = false
    for (let i = this.shadowCount; i < this.shadows.length; i++) this.shadows[i].visible = false
    this.renderer.render(this.scene, this.camera)
  }
}
