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
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(64, 1, 0.04, 85)
  private maps: Record<string, THREE.Texture> = {}
  private door = new THREE.Group()
  private disc = softDisc()
  private lights: THREE.Sprite[] = []
  private sprites: THREE.Sprite[] = []
  private shadows: THREE.Mesh[] = []
  private used = 0
  private shadowCount = 0

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false })
    this.scene.fog = new THREE.FogExp2(0x650d20, 0.037)
    this.scene.add(this.door)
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
    panel('pavers', 0, 0, 21, 12, 54, 0, 0, 4, 18, true)
    for (const side of [-1, 1]) {
      const edge = side * 6
      panel('grate', side * 4.85, 0.008, 21, 1.25, 54, 0, 0, 1, 38, true)
      panel('masonry', edge, 0.31, 21, 54, 0.62, PI / 2, 0, 36, 1)
      for (let z = -6; z < 48; z += 6) {
        panel('architecture', edge * 0.99, 1.3, z + 3, 6, 1.85, PI / 2, 2)
        if (
          (side < 0 && [6, 12, 30, 42].includes(z)) ||
          (side > 0 && [-6, 12, 30, 42].includes(z))
        ) {
          panel('chapel', edge, 3.25, z + 3, 6, 6, PI / 2)
          panel('masonry', edge, 7.65, z + 3, 6, 3, PI / 2, 0, 2, 1)
          for (const end of [z, z + 6]) {
            panel('masonry', edge + side * 1.55, 4.5, end, 3.1, 9, 0, 0, 1, 3)
            panel('architecture', edge + side * 1.65, 5.8, end - 0.03, 3.3, 4.8, 0, 3)
          }
        }
        const large = z % 12 === 0
        panel(
          'architecture',
          edge,
          large ? 4.4 : 2.55,
          z - 0.08,
          large ? 4.3 : 2.7,
          large ? 9 : 5.2,
          0,
          1,
        )
        panel('props', side * 5.15, 1.07, z + 3, 2.25, 2.25, 0, 0)
        const light = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.disc,
            color: 0xff5722,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        )
        light.position.set(side * 5.12, 1.56, -(z + 3) + 0.1)
        light.scale.setScalar(2.55)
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
        panel('masonry', side * 4.65, 3, z, 3.3, 6, 0, 0, 1, 2)
        panel('architecture', side * 4.68, 3.45, z - 0.11, 2.6, 4.8, 0, 3)
      }
    }
    for (const z of [-5.5, gate, 47.6]) {
      panel('architecture', 0, 4.65, z - 0.19, 12, 9.4)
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
      [-4.45, 5.6, 1, 1.8],
      [-4, 4.8, 2, 1.2],
      [-2.95, 4.2, 8, 1.55],
      [4.55, 7, 11, 2.3],
      [-4.7, 10.2, 4, 3.5],
      [3.7, 11, 9, 1.2],
      [-3.2, 16.6, 10, 1.6],
      [-4.6, 25, 4, 3.4],
      [4.3, 29, 1, 1.6],
      [-3.5, 33, 8, 2],
      [4.7, 39, 4, 3.5],
      [0, altar, 6, 3.2],
    ]) {
      panel('props', x, size * 0.48, z, size, size, 0, i)
    }
    for (const [key, planes] of batches) {
      const name = key.replace('door:', '')
      const material = new THREE.MeshBasicMaterial({
        map: this.maps[name],
        side: THREE.DoubleSide,
        alphaTest: 0.23,
        color: grids[name] ? 0xffffff : 0xd8bfcf,
      })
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
    if (sprite.name !== key) {
      sprite.material.map?.dispose()
      sprite.material.map = this.maps[key].clone()
      sprite.material.needsUpdate = true
      sprite.name = key
    }
    selectCell(sprite.material.map!, grids[key], index)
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

  draw(game: Game) {
    const { time, yaw, pitch, player } = game
    this.camera.position.set(player.x, 1.55 + game.bob, -player.y)
    this.camera.rotation.set(pitch + game.flash * 0.019, -yaw, game.damage * 0.032, 'YXZ')
    const sky = this.maps.vista
    const width = Math.min(0.96, this.camera.aspect * 0.43)
    sky.repeat.set(width, 0.92)
    sky.offset.set(0.5 - width / 2 + yaw / PI, 0.125 + pitch * 0.69)
    this.door.position.y = game.gateLift * 6.2
    this.lights.forEach(
      (light, i) =>
        (light.material.opacity = 0.52 + 0.13 * sin(i + time * 8) + 0.07 * cos(time * 17 + i)),
    )
    this.shadowCount = this.used = 0
    for (const foe of game.enemies) {
      const { health, death, hurt, attack, age, pos, size, kind } = foe
      const actor = clips.unfinished
      const index = !health
        ? frame(actor.death, death)
        : hurt > 0
          ? frame(actor.hurt, 0.22 - hurt)
          : attack > 0
            ? frame(actor.attack, Math.max(0, 0.32 - attack))
            : frame(age < 2 ? actor.idle : actor.move, age)
      this.shadow(pos, size)
      const float = health && foe === game.boss ? 0.52 + sin(time * 3) * 0.19 : -0.035
      const sprite = this.sprite(kind, index, pos, size * 0.5 + float, size)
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
    for (const pos of game.kits) {
      this.shadow(pos, 1.25)
      this.sprite('props', 12, pos, 0.68 + 0.08 * sin(time * 3), 1.15)
    }
    for (const bolt of game.bolts)
      this.sprite('effects', frame(clips.effects.plasma, time % 0.44), bolt.pos, 1.45, 1.45)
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
