import { Haze } from './lighting'
import { fixtures } from './level'
import * as T from 'three'
import { bake, prop } from './models'
import { registers } from './census'
import { altar, gate } from './game'

const { PI, sin, cos } = Math
const steel = 0x564955
const brass = 0xbf7040
const cyan = 0x84fff6
const amber = 0xff6324
const red = 0xff1844
const bone = 0xe9c89d

// Batch the static machinery by finish. Build with positive distances along the line.
class Parts {
  private batches = new Map<string | number, T.BufferGeometry[]>()
  add(finish: string | number, geometry: T.BufferGeometry) {
    if (!this.batches.has(finish)) this.batches.set(finish, [])
    this.batches.get(finish)!.push(geometry)
  }
  box(
    finish: string | number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    angle = 0,
  ) {
    this.add(finish, new T.BoxGeometry(w, h, d).rotateZ(angle).translate(x, y, -z))
  }
  pipe(finish: string | number, x: number, y: number, z: number, r: number, h: number, axis = 'y') {
    const g = new T.CylinderGeometry(r, r, h, 12)
    if (axis === 'z') g.rotateX(PI / 2)
    if (axis === 'x') g.rotateZ(PI / 2)
    this.add(finish, g.translate(x, y, -z))
  }
  curve(finish: string | number, r: number, points: number[][]) {
    const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, -z)))
    this.add(finish, new T.TubeGeometry(path, 16, r, 6, false))
  }
  build(maps: Record<string, T.Texture>) {
    const group = new T.Group()
    for (const [finish, parts] of this.batches) {
      const glow = finish === cyan || finish === amber || finish === red
      const material = new T.MeshBasicMaterial({
        ...(typeof finish === 'string' ? { map: maps[finish] } : { color: finish }),
        vertexColors: !glow,
      })
      material.userData.emissive = glow
      group.add(new T.Mesh(bake(parts), material))
    }
    return group
  }
}

// The overhead carrier transports the remains of rejected vessels back to intake.
function carrier(maps: Record<string, T.Texture>) {
  const p = new Parts()
  p.box(steel, 0, 0, 0, 0.47, 0.28, 0.53)
  p.pipe(brass, 0, -0.51, 0, 0.038, 1)
  p.add('props', prop(9, 0.68).rotateY(0.4).translate(0, -1.36, 0))
  p.add(
    'viscera',
    new T.SphereGeometry(0.24, 12, 10).scale(0.98, 1.44, 0.72).translate(0, -1.63, 0),
  )
  for (let j = 0; j < 13; j++) {
    p.add(
      'viscera',
      new T.SphereGeometry(0.082, 7, 5)
        .scale(1.16, 0.74, 1)
        .translate(0.04 * sin(j * 0.43), -1.19 - j * 0.078, -0.087),
    )
  }
  for (let j = 0; j < 5; j++) {
    p.curve('viscera', 0.024, [
      [0.1 * cos(j), -1.76, 0],
      [0.21 * sin(j), -1.99, -0.14],
      [0.12 * cos(j), -2.23, -0.11],
      [0.08 * sin(j), -2.1 - j * 0.11, 0],
    ])
  }
  for (const s of [-1, 1]) {
    p.curve(bone, 0.041, [
      [0, -1.32, 0],
      [s * 0.367, -1.4, 0],
      [s * 0.4, -1.76, 0.06],
      [s * 0.37, -1.88 + s * 0.08, 0.15],
    ])
    p.add('viscera', new T.SphereGeometry(0.105, 8, 7).translate(s * 0.34, -1.4, 0))
    p.curve('viscera', 0.042, [
      [0, -1.26, 0],
      [s * 0.31, -1.35, -0.05],
      [s * 0.367, -1.56, -0.03],
      [s * 0.386, -1.77, 0],
    ])
    for (let j = 0; j < 6; j++) {
      const y = -1.41 - j * 0.104
      const x = s * (0.23 + 0.058 * sin(j * 0.77))
      p.curve(j % 3 ? 0xd19270 : bone, 0.025, [
        [0, y, 0.12],
        [x, y, 0.03],
        [x * 0.91, y - 0.04, -0.155],
        [s * (0.014 + j * 0.014), y - 0.102, -0.21],
      ])
    }
    p.curve('viscera', 0.049, [
      [s * 0.06, -1.9, 0],
      [s * 0.14, -2.25, -0.13],
      [s * 0.03, -2.39, 0.06],
      [s * 0.09, -2.69 + s * 0.17, 0],
    ])
  }
  return p.build(maps)
}

function sign(label: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#10121a'
  ctx.fillRect(0, 0, 1024, 128)
  ctx.fillStyle = '#fbaf55'
  for (const x of [15, 878])
    for (let i = 0; i < 5; i++) {
      ctx.setTransform(1, 0, -0.36, 1, x + 26 + i * 23, 24)
      ctx.fillRect(0, 0, 12, 80)
    }
  ctx.resetTransform()
  ctx.font = 'bold 74px monospace'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffe3bb'
  ctx.fillText(label, 512, 90, 690)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const material = new T.MeshBasicMaterial({ map })
  material.userData.emissive = true
  return new T.Mesh(new T.PlaneGeometry(5.4, 0.675), material)
}

export class Factory {
  private rotors: T.Group[] = []
  private hooks: T.Group[] = []
  private haze = new Haze()
  private pulse = new T.Group()
  constructor(scene: T.Scene, maps: Record<string, T.Texture>) {
    const p = new Parts()
    const rotor = new Parts()
    for (let j = 0; j < 7; j++) {
      const a = (j * PI * 2) / 7
      rotor.box(0x231a26, 0.6 * cos(a), 0.6 * sin(a), 0, 1.05, 0.31, 0.09, a + 0.31)
    }
    rotor.pipe(brass, 0, 0, 0, 0.25, 0.24, 'z')
    const fan = rotor.build(maps)
    for (let z = -6; z < 48; z += 6) {
      const mid = z + 3
      const cold = z < gate
      p.box('abattoir', 0, -0.12, mid, 8.15, 0.24, 6)
      p.box('plating', 0, 7.8, mid, 12, 0.4, 6)
      p.box('plating', 0, 6.81, z, 12, 0.54, 0.53)
      p.box(steel, 0, 6.48, z, 12, 0.16, 0.68)
      for (const side of [-1, 1]) {
        p.box('grate', side * 5, -0.12, mid, 2, 0.24, 6)
        p.box('plating', side * 6.21, 3.6, mid, 0.64, 7.2, 6)
        p.box('plating', side * 5.62, 3.3, z, 0.8, 6.6, 0.83)
        p.box(steel, side * 4.78, 5.95, z, 2.72, 0.31, 0.48, -side * 0.76)
        p.box(brass, side * 5.16, 1.75, z, 0.1, 3.5, 0.28)
        p.box(cold ? cyan : red, side * 5.09, 2.45, z, 0.085, 1.6, 0.12)
        this.haze.add(side * 5, 2.38, z, cold ? cyan : red, 1.42, 3.4)
        for (const y of [0.3, 0.57, 4.8, 5.34]) {
          p.pipe(y === 5.34 ? brass : 'abattoir', side * 5.43, y, mid, y > 4 ? 0.24 : 0.13, 6, 'z')
          for (const dz of [-1.9, 1.9])
            p.pipe(steel, side * 5.43, y, mid + dz, y > 4 ? 0.3 : 0.17, 0.16, 'z')
        }
        for (let i = 0; i < 3; i++)
          p.pipe(i === 1 ? brass : steel, side * (2.24 + 0.49 * i), 6.75, mid, 0.22, 6, 'z')
        p.box(steel, side * 3.92, 0.02, mid, 0.21, 0.04, 6)
        for (let j = 0; j < 9; j++)
          p.box(0xd29245, side * 3.92, 0.046, z + (j * 2) / 3, 0.17, 0.012, 0.37)
        p.box(steel, side * 2.32, 6.33, mid, 1.55, 0.15, 0.44)
        p.box(cold ? cyan : amber, side * 2.32, 6.235, mid, 1.42, 0.08, 0.32)
        this.haze.add(side * 2.32, 6.12, mid, cold ? cyan : amber, 4.55, 1.78)
        if ((z / 6 + side) % 3 === 0 || (!cold && side < 0)) {
          p.box('incubator', side * 5.63, 2.72, mid, 0.64, 4.8, 4.16)
          for (const dz of [-1.13, 1.13]) {
            p.pipe(brass, side * 5.25, 2.6, mid + dz, 0.11, 4.2)
            p.pipe(red, side * 5.15, 2.6, mid + dz, 0.04, 3.52)
          }
          this.haze.add(side * 5.11, 2.42, mid, red, 3.7, 5)
        } else {
          p.pipe('abattoir', side * 5.72, 3, mid, 1.39, 0.32, 'x')
          p.pipe(cold ? cyan : amber, side * 5.54, 3, mid, 1.16, 0.06, 'x')
          const f = fan.clone()
          f.position.set(side * 5.4, 3, -mid)
          f.rotation.y = PI / 2
          f.userData.moving = true
          scene.add(f)
          this.rotors.push(f)
          for (let j = -4; j <= 4; j++)
            p.box(steel, side * 5.2, 3, mid + j * 0.26, 0.09, 2.44, 0.045)
          this.haze.add(side * 5.07, 3, mid, cold ? cyan : amber, 3, 3)
        }
        p.curve(0x211521, 0.052, [
          [side * 4, 6.6, z],
          [side * 4.2, 5.13, mid],
          [side * 4, 6.62, z + 6],
        ])
      }
    }
    p.box(steel, -1.24, 6.04, 21, 0.24, 0.38, 54)
    const trolley = carrier(maps)
    for (let j = 0; j < 7; j++) {
      const hook = trolley.clone()
      hook.userData.moving = true
      scene.add(hook)
      this.hooks.push(hook)
    }
    for (const [z, label] of [
      [gate, '01   /   RENDERING'],
      [47.6, '02   /   RECLAMATION'],
      [-5.5, '47   /   INTAKE'],
    ] as const) {
      const dir = z < 0 ? -1 : 1
      for (const s of [-1, 1]) {
        p.box('plating', s * 4.6, 3.5, z, 3.3, 7, 1.08)
        p.pipe('abattoir', s * 3.22, 3, z - dir * 0.66, 0.32, 6)
        for (let i = 0; i < 5; i++)
          p.pipe(brass, s * 3.22, 0.6 + i * 1.22, z - dir * 0.66, 0.39, 0.15)
        p.box(red, s * 2.9, 2.44, z - dir * 0.86, 0.07, 4.88, 0.07)
        this.haze.add(s * 2.86, 2.46, z - dir * 0.97, red, 1, 6)
      }
      p.box('plating', 0, 6.41, z, 6.2, 2.8, 1.12)
      p.box(steel, 0, 5.22, z - dir * 0.65, 5.7, 0.94, 0.42)
      const plate = sign(label)
      plate.position.set(0, 5.22, -z + dir * 0.88)
      if (dir < 0) plate.rotation.y = PI
      scene.add(plate)
      if (z !== gate) p.box('airlock', 0, 2.6, z, 6.1, 5.2, 0.78)
    }
    for (const {
      pos: { x, y: z },
    } of registers) {
      p.box('plating', x, 0.65, z, 1.08, 1.3, 0.73)
      p.box(steel, x, 1.24, z, 1.44, 0.22, 1.15)
      p.box('abattoir', x, 1.83, z, 1.43, 1.16, 0.73)
      for (const s of [-1, 1]) {
        p.pipe(brass, x + 0.73 * s, 1.8, z, 0.06, 1.34)
        p.box(amber, x, 1.89, z + s * 0.38, 1.22, 0.89, 0.04)
      }
      this.haze.add(x, 1.86, z - 0.57, amber, 2.36, 1.66)
    }
    // A pulsing organic core grown into the last press.
    const heart = new Parts()
    heart.add('viscera', new T.SphereGeometry(0.94, 24, 16).scale(0.93, 1.16, 0.84))
    this.pulse = heart.build(maps)
    this.pulse.position.set(0, 2.2, -altar)
    scene.add(this.pulse)
    this.haze.add(0, 2, altar - 0.86, red, 3.7, 3.7)
    for (let j = 0; j < 12; j++) {
      const s = j % 2 ? 1 : -1,
        k = (j % 6) * 0.41
      p.curve(j % 3 ? 'viscera' : 0x62001b, 0.06 + j * 0.011, [
        [s * 0.25, 2, altar],
        [s * (1 + k), 1.4 + k, 46.6],
        [s * (1.8 + k), j % 3 ? 4.6 : 0, 46],
        [s * 4.6, 3 + k, 44 - j * 0.63],
      ])
    }
    for (const [x, z] of [
      [-2.96, 4.2],
      [-3.2, 16.6],
      [-3.5, 33],
      [2.76, 43],
    ]) {
      p.add('props', prop(9, 0.85).rotateY(z).translate(x, -0.1, -z))
      for (let i = 1; i <= 4; i++) {
        p.curve(
          i === 3 ? 0xc83e43 : 'viscera',
          0.042 + i * 0.012,
          Array.from({ length: 12 }, (_, k) => [
            x + 0.23 * i * cos(k * 0.63 + i),
            0.115 + 0.05 * sin(k + i),
            z + 0.14 * i * sin(k * 0.63),
          ]),
        )
      }
    }
    // Steel footings remain after a glass vessel ruptures.
    for (const { x, z, index, size } of fixtures)
      if (index === 4) {
        p.pipe('abattoir', x, 0.085, z, 0.23 * size, 0.17)
        p.pipe(brass, x, 0.18, z, 0.21 * size, 0.055)
      }
    for (const side of [-1, 1])
      for (const z of [6, 18, 30, 42]) {
        for (let i = 0; i < 4; i++) this.haze.add(side * 4.94, 0.34, z, 0xaac6d4, 1.75, 2.24, true)
      }
    scene.add(this.haze.build(), p.build(maps))
  }

  animate(time: number, eye: T.Vector3) {
    this.rotors.forEach((fan, i) => (fan.rotation.z = time * (i % 2 ? 1.8 : -2.4) + i))
    this.hooks.forEach((hook, i) => {
      hook.position.set(-1.24, 5.92, 5 - ((i * 7.4 + time * 0.67) % 51.8))
      // Pass through the sealed transfer hatch out of view.
      hook.visible =
        Math.abs(hook.position.z + gate) > 1.14 && Math.abs(hook.position.z - eye.z) < 20
      hook.rotation.z = 0.07 * sin(time * 1.8 + i)
      hook.rotation.y = 0.9 * sin(time * 0.51 + i * 5)
    })
    this.haze.update(time)
    this.pulse.scale.setScalar(0.95 + 0.1 * Math.pow(Math.max(0, sin(time * 5)), 5))
  }
}
