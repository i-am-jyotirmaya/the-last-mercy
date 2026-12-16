import { gate } from './game'
import { MathUtils, PerspectiveCamera } from 'three'
import type sounds from './sounds.json'
type Point = [number, number, number]
type Shot = {
  seconds: number
  caption: string
  sound: keyof typeof sounds
  from: Point
  to: Point
  look: Point
  fov: number
  follow?: number
}

// Positions use the same positive distance down the production line as the game.
const prologue: Shot[] = [
  {
    seconds: 4.8,
    caption: 'Nineteen years ago, the last hospital in Hallow closed its doors.',
    sound: 'gate',
    from: [1.12, 1.06, 13.8],
    to: [-0.54, 2.3, 16.6],
    look: [0, 3.28, gate],
    fov: 58,
  },
  {
    seconds: 4.8,
    caption: 'The death certificates kept coming. So did the spare parts.',
    sound: 'murmur',
    from: [1.75, 3.65, 2.95],
    to: [0.76, 4.5, 4.16],
    look: [-1.24, 4.38, 5.63],
    follow: 0.67,
    fov: 44,
  },
  {
    seconds: 4.6,
    caption: 'They took the sick apart and grew new workers from what was left.',
    sound: 'heart',
    from: [-2.18, 2.87, 6.32],
    to: [-2.74, 2.18, 7.64],
    look: [-5.32, 2.82, 8.65],
    fov: 47,
  },
  {
    seconds: 4.7,
    caption: 'When I woke up, I could feel two hearts beating in my chest.',
    sound: 'heart',
    from: [1.6, 1.18, 2.24],
    to: [2.44, 1.56, 3.37],
    look: [3.42, 1.45, 4.9],
    fov: 46,
  },
  {
    seconds: 4.1,
    caption: 'One of them knew my name.',
    sound: 'unfinished-alert',
    from: [0, 0.43, -1.42],
    to: [0, 1.55, 0],
    look: [0, 1.55, 6],
    fov: 64,
  },
]
const custodian: Shot[] = [
  {
    seconds: 3.3,
    caption: 'The foreman still counts every heart on the line.',
    sound: 'portal',
    from: [-1.9, 0.54, 29],
    to: [1.13, 1.1, 33],
    look: [0, 3, 41],
    fov: 57,
  },
  {
    seconds: 3,
    caption: '“Forty-seven. You have one too many.”',
    sound: 'custodian-alert',
    from: [0.84, 3.4, 35.1],
    to: [-0.45, 3.49, 36.85],
    look: [0, 3.4, 41],
    fov: 54,
  },
]
export const reels = { prologue, custodian }
export type Reel = keyof typeof reels

export class Film {
  index = 0
  elapsed = 0
  time = 0
  constructor(
    readonly reel: Reel,
    readonly replay = false,
  ) {}
  get shot() {
    return reels[this.reel][this.index]
  }
  advance(dt: number) {
    this.elapsed += dt
    this.time += dt
    if (this.elapsed >= this.shot.seconds) {
      this.elapsed -= this.shot.seconds
      this.index++
    }
  }
  get fade() {
    return (
      1 - MathUtils.smoothstep(Math.min(this.elapsed, this.shot.seconds - this.elapsed), 0, 0.44)
    )
  }
  position(camera: PerspectiveCamera) {
    const { from, to, seconds, look, fov, follow = 0 } = this.shot
    const t = MathUtils.smootherstep(this.elapsed, 0, seconds)
    const travel = follow * this.elapsed
    camera.position.set(
      MathUtils.lerp(from[0], to[0], t),
      MathUtils.lerp(from[1], to[1], t),
      -MathUtils.lerp(from[2], to[2], t) - travel - 0.002,
    )
    camera.lookAt(look[0], look[1], -look[2] - travel)
    camera.fov = fov
  }
}
