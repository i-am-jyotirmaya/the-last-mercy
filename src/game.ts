import { fixtures } from './level'
import { MathUtils, Vector2 } from 'three'
import clips from './clips.json' with { type: 'json' }
import type sounds from './sounds.json'

type Creature = 'unfinished' | 'penitent' | 'custodian'
type Phase = 'hunt' | 'seal' | 'cross' | 'boss' | 'heart' | 'won' | 'dead'
type Sound = keyof typeof sounds
type Effect = keyof typeof clips.effects
export type Input = {
  forward: number
  right: number
  yaw: number
  pitch: number
  fire: boolean
  use: boolean
}
export type Enemy = ReturnType<typeof enemy>
export const gate = 22
export const altar = 46
const { clamp } = MathUtils
const { sin, cos } = Math

function enemy(kind: Creature, x: number, z: number, size: number, health: number, speed: number) {
  return {
    kind,
    pos: new Vector2(x, z),
    size,
    health,
    maxHealth: health,
    speed,
    hurt: 0,
    attack: 0,
    cooldown: 0,
    age: 0,
    death: 0,
  }
}

const { charge, fire, vent } = clips.pulsar
const seconds = (clip: typeof charge) => (clip.ms * clip.frames.length) / 1000
const chargeTime = seconds(charge)
const fireTime = seconds(fire)
const recovery = fireTime + seconds(vent)

export function frame(clip: { frames: number[]; ms: number; loop: boolean }, elapsed: number) {
  const index = Math.floor((Math.max(0, elapsed) * 1000) / clip.ms)
  return clip.frames[
    clip.loop ? index % clip.frames.length : Math.min(index, clip.frames.length - 1)
  ]
}

// World coordinates are metres along (x, distance down the bridge). The view maps distance to -Z.
export class Game {
  phase: Phase = 'hunt'
  time = 0
  player = new Vector2()
  yaw = 0
  pitch = 0
  health = 100
  walk = 0
  bob = 0
  gateLift = 0
  enemies = [
    enemy('unfinished', 0, 6, 2.65, 2, 1.1),
    enemy('penitent', 2.45, 10, 2.85, 3, 0.72),
    enemy('unfinished', -2.7, 13, 2.65, 2, 1.3),
  ]
  boss = enemy('custodian', 0, 41, 5.1, 12, 0.68)
  kits = [new Vector2(-2.6, 6.5), new Vector2(2.2, 27)]
  crates = [new Vector2(-4.45, 5.6), new Vector2(4.3, 29)]
  cells: Vector2[] = []
  ward = 0
  loot = ''
  private lootUntil = 0
  bolts: { pos: Vector2; velocity: Vector2 }[] = []
  effects: { pos: Vector2; height: number; kind: Effect; age: number }[] = []
  message = ''
  private messageEnd = 0
  private nextStep = 0
  private nextHeartbeat = 0
  private charge = 0
  private cooldown = 0
  flash = 0
  damage = 0
  hit = 0
  kills = 0

  constructor(private sound: (key: Sound, pan?: number) => void) {
    this.tell('Hallow went silent nineteen years ago. Now it has a pulse.', 4)
  }

  get objective() {
    switch (this.phase) {
      case 'hunt':
        return 'Clear the causeway'
      case 'seal':
        return 'Break the gate seal'
      case 'cross':
        return 'Enter the sanctuary'
      case 'boss':
        return 'Silence the Custodian'
      case 'heart':
        return 'Listen at the altar'
      default:
        return ''
    }
  }

  get destination() {
    if (this.phase === 'seal') return gate
    if (this.phase === 'heart') return altar
    return null
  }

  get canUse() {
    return (
      this.destination !== null && Math.hypot(this.player.x, this.player.y - this.destination) < 3.6
    )
  }

  private nearby(list: Vector2[], distance = 2.4) {
    return list.find((pos) => pos.distanceTo(this.player) < distance)
  }

  get action() {
    if (this.canUse) return this.phase === 'seal' ? 'Break seal' : 'Listen'
    if (this.nearby(this.crates)) return 'Open supplies'
    if (this.nearby(this.kits)) return 'Take medkit'
    if (this.nearby(this.cells)) return 'Absorb cell'
    return ''
  }

  private collect(use: boolean) {
    if (this.time >= this.lootUntil) this.loot = ''
    const crate = use && this.nearby(this.crates)
    const kit = this.nearby(this.kits, use ? 2.4 : 1.1)
    const cell = this.nearby(this.cells, use ? 2.4 : 1.35)
    const pos = crate || kit || cell
    if (!pos) return
    const healing = pos === kit ? Math.min(35, 100 - this.health) : 0
    const shield = Math.min(100 - this.ward, pos === crate ? 30 : pos === cell ? 15 : 35 - healing)
    if (!healing && !shield) {
      this.loot = 'Ward full'
      this.lootUntil = this.time + 0.3
      return
    }
    this.health += healing
    this.ward += shield
    const items = pos === crate ? this.crates : pos === kit ? this.kits : this.cells
    items.splice(items.indexOf(pos), 1)
    this.loot = [healing && '+' + healing + ' health', shield && '+' + shield + ' ward']
      .filter(Boolean)
      .join('  ·  ')
    this.lootUntil = this.time + 1.6
    this.effects.push({ pos, height: 0.85, kind: 'echo', age: 0 })
    this.sound(healing ? 'health' : 'confirm')
  }

  get weaponFrame() {
    if (this.cooldown > 0) {
      const t = recovery - this.cooldown
      return t < fireTime ? frame(fire, t) : frame(vent, t - fireTime)
    }
    return this.charge > 0 ? frame(charge, this.charge) : frame(clips.pulsar.idle, this.time)
  }
  get power() {
    return this.cooldown > 0 ? 0 : this.charge / chargeTime
  }

  private tell(message: string, duration = 2.5) {
    this.message = message
    this.messageEnd = this.time + duration
  }

  private pan(pos: Vector2) {
    const relative = pos.clone().sub(this.player).normalize()
    return relative.x * cos(this.yaw) - relative.y * sin(this.yaw)
  }

  // Intersect the sight line with upright sprite bounds. Prefer the nearest visible target.
  get target() {
    let nearest: Enemy | undefined
    let range = Infinity
    for (const foe of this.enemies) {
      if (foe.health <= 0) continue
      const delta = foe.pos.clone().sub(this.player)
      const depth = delta.x * sin(this.yaw) + delta.y * cos(this.yaw)
      const offset = delta.x * cos(this.yaw) - delta.y * sin(this.yaw)
      const height = 1.55 + Math.tan(this.pitch) * depth
      const margin = Math.min(0.45, depth * 0.035)
      if (
        depth > 0 &&
        depth < range &&
        Math.abs(offset) < foe.size * 0.24 + margin &&
        height > -0.1 - margin &&
        height < foe.size * 0.93 + margin
      ) {
        nearest = foe
        range = depth
      }
    }
    return nearest
  }

  private shoot() {
    this.sound('pulsar-fire')
    this.flash = 1
    this.charge = 0
    this.cooldown = recovery
    const foe = this.target
    if (!foe) return
    this.hit = 1
    foe.health--
    foe.hurt = 0.22
    const pos = foe.pos.clone().lerp(this.player, 0.12)
    this.effects.push({
      kind: foe === this.boss ? 'plasma' : 'blood',
      pos,
      height: foe.size * 0.52,
      age: 0,
    })
    this.sound(foe.health ? `${foe.kind}-hurt` : `${foe.kind}-death`, this.pan(pos))
    if (!foe.health) {
      this.kills++
      if (foe !== this.boss) this.cells.push(foe.pos.clone())
      if (foe === this.boss) {
        this.bolts = []
        this.phase = 'heart'
        this.tell('The machine stopped. The second heartbeat didn’t.', 4)
      } else if (this.enemies.every((e) => !e.health)) {
        this.phase = 'seal'
        this.sound('confirm')
        this.tell('The gate knows your name, MERCY-47.')
      }
    }
  }

  private hurt(amount: number) {
    if (this.damage > 0.4) return
    const blocked = Math.min(this.ward, amount)
    this.ward -= blocked
    this.health = Math.max(0, this.health - amount + blocked)
    this.damage = 1
    this.sound(blocked === amount ? 'deflect' : 'wound')
    if (!this.health) this.phase = 'dead'
  }

  private updateEnemy(foe: Enemy, dt: number) {
    if (!foe.health) {
      foe.death += dt
      return
    }
    foe.age += dt
    if (foe.age < 2) {
      if (foe.age === dt) this.sound(`${foe.kind}-alert`, this.pan(foe.pos))
      return
    }
    foe.cooldown -= dt
    foe.hurt -= dt
    const delta = this.player.clone().sub(foe.pos)
    const distance = delta.length()
    const boss = foe === this.boss
    const ranged = boss || foe.kind === 'penitent'
    const reach = boss ? 17 : ranged ? 7 : 1.55
    if (boss) foe.pos.x = 2.6 * sin((foe.age - 2) * 0.64)
    if (foe.attack > 0) {
      foe.attack -= dt
      if (foe.attack <= 0) {
        if (ranged) {
          this.bolts.push({
            pos: foe.pos.clone(),
            velocity: delta.normalize().multiplyScalar(boss ? 6 : 4.5),
          })
        } else if (distance < reach + 0.45) this.hurt(12)
      }
      return
    }
    if (distance > reach) {
      foe.pos.addScaledVector(delta.normalize(), dt * foe.speed)
    } else if (foe.cooldown <= 0) {
      foe.attack = boss ? 0.8 : 0.48
      foe.cooldown = boss ? 2.2 : 1.95
      this.sound(`${foe.kind}-attack`, this.pan(foe.pos))
    }
  }

  private move(input: Input, dt: number) {
    this.yaw += input.yaw
    this.pitch = clamp(this.pitch + input.pitch, -0.76, 0.76)
    const direction = new Vector2(input.right, input.forward).clampLength(0, 1)
    const before = this.player.clone()
    this.player.addScaledVector(direction.rotateAround(new Vector2(), -this.yaw), dt * 4.6)
    for (const foe of this.enemies) {
      if (!foe.health) continue
      const away = this.player.clone().sub(foe.pos)
      const gap = foe === this.boss ? 2.8 : 1.12
      if (away.length() < gap) this.player.copy(foe.pos).add(away.setLength(gap))
    }
    for (const { x, z, radius } of fixtures) {
      const offset = this.player.clone().sub(new Vector2(x, z))
      if (offset.length() < radius + 0.32)
        this.player.set(x, z).add(offset.setLength(radius + 0.32))
    }
    for (const crate of this.crates) {
      const offset = this.player.clone().sub(crate)
      if (offset.length() < 1.1) this.player.copy(crate).add(offset.setLength(1.1))
    }
    const beyond = this.phase === 'boss' || this.phase === 'heart'
    const limit = this.gateLift < 0.85 ? gate - 1.25 : this.phase === 'boss' ? 37 : altar - 1
    this.player.y = clamp(this.player.y, beyond ? gate + 1 : -3, limit)
    const width = Math.abs(this.player.y - gate) < 2 ? 2.25 : 4.25
    this.player.x = clamp(this.player.x, -width, width)
    const moved = before.distanceTo(this.player)
    this.walk += moved
    this.bob = moved > 0.001 ? sin(this.walk * 2.25) * 0.045 : 0
    if (this.walk > this.nextStep) {
      this.nextStep = this.walk + 1.4
      this.sound(this.walk % 2.8 > 1.4 ? 'step1' : 'step2')
    }
  }

  step(input: Input, dt: number) {
    if (this.phase === 'dead' || this.phase === 'won') return
    this.time += dt
    if (this.time >= this.messageEnd) this.message = ''
    this.move(input, dt)
    this.flash = Math.max(0, this.flash - dt * 6)
    this.hit = Math.max(0, this.hit - dt * 4)
    this.damage = Math.max(0, this.damage - dt * 1.8)
    this.effects = this.effects.filter((e) => (e.age += dt) < 0.47)
    if (this.cooldown > 0) {
      if (this.cooldown > recovery - fireTime && this.cooldown - dt <= recovery - fireTime)
        this.sound('pulsar-vent')
      this.cooldown -= dt
    } else if (input.fire || this.charge > 0) {
      if (!this.charge) this.sound('pulsar-charge')
      this.charge += dt
      if (this.charge >= chargeTime) this.shoot()
    }

    this.collect(input.use && !this.canUse)
    if (this.canUse && input.use) {
      if (this.phase === 'heart') {
        this.phase = 'won'
        this.sound('portal')
        return
      }
      this.phase = 'cross'
      this.sound('gate')
      this.tell('“Forty-seven. Come closer.”')
    }
    if (this.phase === 'cross') {
      this.gateLift = Math.min(1, this.gateLift + dt * 0.72)
      if (this.player.y > gate + 2) {
        this.phase = 'boss'
        this.enemies.push(this.boss)
        this.tell('Strafe to evade the Custodian’s pulses.', 3.5)
      }
    }
    if ((this.phase === 'heart' || this.health <= 30) && this.time >= this.nextHeartbeat) {
      this.sound('heart')
      this.nextHeartbeat = this.time + 1.35
    }
    for (const foe of this.enemies) this.updateEnemy(foe, dt)
    this.bolts = this.bolts.filter((bolt) => {
      bolt.pos.addScaledVector(bolt.velocity, dt)
      if (bolt.pos.distanceTo(this.player) < 0.68) {
        this.hurt(18)
        return false
      }
      return bolt.pos.y > -4 && bolt.pos.y < altar + 1 && Math.abs(bolt.pos.x) < 5.7
    })
  }
}
