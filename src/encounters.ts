import { Vector2, MathUtils } from 'three'
import type { Enemy } from './game'

export const attacks = {
  slam: { windup: 1.08, rest: 3.1 },
  swipe: { windup: 0.53, rest: 1.85 },
  lunge: { windup: 0.76, rest: 2.5 },
  bolt: { windup: 0.62, rest: 2.1 },
  fork: { windup: 0.9, rest: 2.7 },
  fan: { windup: 0.88, rest: 2.25 },
  rupture: { windup: 1.32, rest: 2.55 },
} as const
export type Attack = keyof typeof attacks

export function nextAttack(foe: Enemy, distance: number): Attack {
  if (foe.kind === 'joined') return 'slam'
  if (foe.kind === 'unfinished') return distance > 1.8 ? 'lunge' : 'swipe'
  if (foe.kind === 'penitent') return foe.casts % 2 ? 'fork' : 'bolt'
  return (['fan', 'rupture', 'bolt'] as const)[foe.casts % 3]
}

export function angles(attack: Attack, enraged: boolean) {
  if (attack === 'fork') return [-0.14, 0.14]
  if (attack === 'fan') return enraged ? [-0.44, -0.22, 0, 0.22, 0.44] : [-0.26, 0, 0.26]
  return [0]
}

// Slower enemies circle outside melee range. Steering is damped so changing
// targets or recovering from a hit never snaps a creature to a new heading.
export function steer(foe: Enemy, others: Enemy[], delta: Vector2, dt: number) {
  const distance = delta.length()
  const caster = foe.kind === 'penitent'
  const heavy = foe.kind === 'joined'
  const wave = Math.sin(foe.age * 1.55 + foe.seed)
  const flank = Math.sign(foe.seed) * MathUtils.smoothstep(distance, 2.4, 5)
  const sidestep = caster ? wave * 0.94 : heavy ? 0.05 * wave : 0.51 * flank + 0.2 * wave
  const forward = delta.normalize()
  const side = new Vector2(forward.y, -forward.x)
  const approach = caster
    ? MathUtils.clamp((distance - 6) * 0.65, -0.8, 1)
    : Math.min(1, (distance - 1.5) * 2.4)
  const desired = forward.multiplyScalar(approach).addScaledVector(side, sidestep)
  for (const other of others) {
    if (foe === other || !other.health) continue
    const gap = foe.pos.clone().sub(other.pos)
    if (gap.lengthSq() < 2.56) desired.add(gap.setLength((1.6 - gap.length()) * 1.45))
  }
  // Short steps following a strike, then commit weight to the next stride.
  const recovery = foe.cooldown - (attacks[foe.pattern].rest - attacks[foe.pattern].windup)
  const balance = foe.casts ? MathUtils.smoothstep(-recovery, 0, heavy ? 0.82 : 0.46) : 1
  const pace = 1 + (heavy ? 0.27 : 0.11) * Math.sin(foe.stride * 5 + foe.seed)
  const impulse = foe.hurt > 0 ? (heavy ? 0.55 : 0.14) : 0.2 + 0.8 * balance
  desired.clampLength(0, 1).multiplyScalar(foe.speed * pace * impulse)
  foe.velocity.lerp(desired, 1 - Math.exp(-dt * (heavy ? 3.4 : 6)))
  foe.pos.addScaledVector(foe.velocity, dt)
  foe.stride += foe.velocity.length() * dt
}
