import { attacks, angles, steer, nextAttack, type Attack } from './encounters'
import { registers, type Verdict } from './census'
import { fixtures, scarLimit, type Scar, type SurfaceHit } from './level'
import { MathUtils, Vector2 } from 'three'
import clips from './clips.json' with { type: 'json' }
import type sounds from './sounds.json'

type Creature = 'joined' | 'unfinished' | 'penitent' | 'custodian'
export type Phase =
  'record' | 'defend' | 'choice' | 'hunt' | 'seal' | 'cross' | 'boss' | 'heart' | 'won' | 'dead'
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
    velocity: new Vector2(),
    aim: new Vector2(),
    pattern: 'swipe' as Attack,
    casts: 0,
    seed: x * 0.81 + z * 0.42,
    stride: 0,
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
  records: number[] = []
  verdict?: Verdict
  get register() {
    const remaining = registers.filter((_, i) => !this.records.includes(i))
    return remaining.sort(
      (a, b) => a.pos.distanceToSquared(this.player) - b.pos.distanceToSquared(this.player),
    )[0]
  }
  decide(choice: Verdict) {
    if (this.phase !== 'choice') return
    this.verdict = choice
    this.phase = 'won'
    this.sound('portal')
  }
  time = 0
  player = new Vector2()
  yaw = 0
  pitch = 0
  health = 100
  velocity = new Vector2()
  lean = 0
  walk = 0
  bob = 0
  gateLift = 0
  enemies = [
    enemy('unfinished', 0, 6, 2.65, 2, 1.1),
    enemy('penitent', 2.45, 10, 2.85, 3, 0.72),
    enemy('unfinished', -2.7, 13, 2.31, 2, 1.57),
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
  broken: number[] = []
  scars: Scar[] = []
  bursts: Scar[] = []
  trace?: (game: Game) => SurfaceHit | undefined
  kills = 0

  constructor(private sound: (key: Sound, pan?: number) => void) {
    this.tell('Hallow has counted its dead for nineteen years. Tonight, one is missing.', 5)
  }

  get objective() {
    switch (this.phase) {
      case 'hunt':
        return 'Clear the causeway'
      case 'record':
        return 'Read ' + this.register.name + ' · ' + this.records.length + '/2'
      case 'defend':
        return 'Survive the recall'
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
    if (this.phase === 'record') return this.register.pos.y
    if (this.phase === 'seal') return gate
    if (this.phase === 'heart') return altar
    return null
  }

  get destinationX() {
    return this.phase === 'record' ? this.register.pos.x : 0
  }
  get canUse() {
    if (this.phase === 'record') return this.register.pos.distanceTo(this.player) < 2.7
    return (
      this.destination !== null && Math.hypot(this.player.x, this.player.y - this.destination) < 3.6
    )
  }

  private nearby(list: Vector2[], distance = 2.4) {
    return list.find((pos) => pos.distanceTo(this.player) < distance)
  }

  get action() {
    if (this.canUse && this.phase === 'record') return 'Read ' + this.register.name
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

  get groundAttack() {
    return this.enemies.find(
      (e) => e.health && e.attack > 0 && (e.pattern === 'slam' || e.pattern === 'rupture'),
    )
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

  private stain(pos: Vector2, cell: number, size: number) {
    this.scars.push({ point: [pos.x, 0.013, -pos.y], normal: [0, 1, 0], cell, size, at: this.time })
    if (this.scars.length > scarLimit) this.scars.shift()
  }
  private burst(pos: Vector2, height: number, cell: number, size: number, normal = [0, 0, 0]) {
    this.bursts.push({ point: [pos.x, height, -pos.y], normal, cell, size, at: this.time })
    if (this.bursts.length > 5) this.bursts.shift()
  }
  private impact(hit: SurfaceHit) {
    const { fixture, crate, point, normal, doorLift } = hit
    const pos = new Vector2(point[0], -point[2])
    if (fixture !== undefined || crate !== undefined) {
      const item = fixture === undefined ? undefined : fixtures[fixture]
      const vat = item?.index === 4
      const organic = vat || item?.index === 9 || item?.index === 11
      if (item && fixture !== undefined) {
        this.broken.push(fixture)
        pos.set(item.x, item.z)
      }
      if (crate !== undefined) {
        pos.copy(this.crates.splice(crate, 1)[0])
        this.cells.push(pos.clone(), pos.clone().add(new Vector2(0.3, 0.18)))
      }
      this.sound(organic ? 'splatter' : 'stone', this.pan(pos))
      this.sound(vat ? 'portal' : 'deflect', this.pan(pos))
      this.stain(pos, vat ? 8 : organic ? 5 : 6, 2.15)
      this.burst(pos, point[1], organic ? 3 : 6, 2)
      this.effects.push({ pos, height: point[1], age: 0, kind: organic ? 'blood' : 'cinders' })
      if (vat) {
        this.cells.push(pos.clone())
        this.effects.push({ pos, height: 1.8, age: 0, kind: 'plasma' })
      }
      return
    }
    this.sound('stone', this.pan(pos))
    this.burst(pos, point[1], 6, 0.6, normal)
    this.effects.push({ pos, height: point[1], age: 0, kind: 'cinders' })
    this.scars.push({ point, normal, doorLift, cell: 6, size: 0.94, at: this.time })
    if (this.scars.length > scarLimit) this.scars.shift()
  }

  private shoot() {
    this.sound('pulsar-fire')
    this.flash = 1
    this.charge = 0
    this.cooldown = recovery
    const foe = this.target
    const hit = this.trace?.(this)
    if (
      hit &&
      (!foe || hit.distance * Math.cos(this.pitch) < foe.pos.distanceTo(this.player) - 0.18)
    ) {
      this.impact(hit)
      return
    }
    if (!foe) {
      this.sound('stone')
      return
    }
    this.hit = 1
    foe.health--
    foe.hurt = 0.22
    if (foe !== this.boss && !foe.attack)
      foe.velocity.addScaledVector(
        foe.pos.clone().sub(this.player).normalize(),
        foe.kind === 'joined' ? 0.55 : 1.6,
      )
    const pos = foe.pos.clone().lerp(this.player, 0.12)
    this.effects.push({
      kind: foe === this.boss ? 'plasma' : 'blood',
      pos,
      height: foe.size * 0.52,
      age: 0,
    })
    this.burst(pos, foe.size * 0.52, 3, foe.health ? 0.74 : 1.6)
    this.stain(foe.pos, foe.health ? 3 : 5, foe.health ? 1.2 : 2.65)
    if (
      hit &&
      hit.distance - foe.pos.distanceTo(this.player) < 3 &&
      hit.fixture === undefined &&
      hit.crate === undefined &&
      hit.normal[1] === 0
    ) {
      this.scars.push({
        point: hit.point,
        normal: hit.normal,
        doorLift: hit.doorLift,
        cell: 0,
        size: 1.6,
        at: this.time,
      })
      if (this.scars.length > scarLimit) this.scars.shift()
    }
    this.sound(foe.health ? `${foe.kind}-hurt` : `${foe.kind}-death`, this.pan(pos))
    if (!foe.health) {
      this.kills++
      this.sound('splatter', this.pan(pos))
      if (foe !== this.boss) this.cells.push(foe.pos.clone())
      if (foe === this.boss) {
        this.bolts = []
        this.phase = 'heart'
        this.tell('The machine stopped. The second heartbeat didn’t.', 4)
      } else if (this.enemies.every((e) => !e.health)) {
        this.bolts = []
        this.phase = this.records.length === 2 ? 'seal' : 'record'
        this.sound('confirm')
        this.tell(
          this.phase === 'seal'
            ? 'The two entries fit together. The seal yields.'
            : this.records.length
              ? 'One entry is missing. Find the other register.'
              : 'Two registers are still lit. Find out who they counted.',
          4,
        )
      }
    }
  }

  private readRegister() {
    const register = this.register
    const side = Math.sign(register.pos.x)
    this.records.push(registers.indexOf(register))
    this.phase = 'defend'
    this.tell(register.entry, 6)
    this.sound('murmur')
    // Enemies appear on the far side of the bridge with a brief grace period.
    const reinforcements = [
      enemy('unfinished', -side * 2.7, 9, 2.65, 2, 1.65),
      enemy('penitent', -side * 2.75, 18, 2.85, 3, 1),
    ]
    if (this.records.length === 2) reinforcements.push(enemy('joined', 0, 18.8, 3.38, 5, 1.38))
    for (const [i, foe] of reinforcements.entries()) {
      foe.age = -0.74 - i * 0.48
      this.effects.push({ kind: 'portal', pos: foe.pos.clone(), height: 1.35, age: 0 })
    }
    this.enemies.push(...reinforcements)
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
    foe.hurt = Math.max(0, foe.hurt - dt)
    const wake = 0.25 + Math.abs(sin(foe.seed)) * 0.85
    if (foe.age >= wake && foe.age - dt < wake) this.sound(`${foe.kind}-alert`, this.pan(foe.pos))
    if (foe.age < 1.25 + wake * 0.68) return
    foe.cooldown -= dt
    const boss = foe === this.boss
    const delta = this.player.clone().sub(foe.pos)
    const distance = delta.length()
    if (foe.attack > 0) {
      foe.attack = Math.max(0, foe.attack - dt)
      if (foe.pattern === 'lunge' && foe.attack < 0.24) {
        const leap = foe.aim.clone().sub(foe.pos)
        foe.pos.add(leap.clampLength(0, Math.min(dt * 8.5, Math.max(0, distance - 1.1))))
      }
      if (!boss) this.resolveProps(foe.pos)
      if (!foe.attack) this.release(foe)
      return
    }
    if (boss) {
      const desired = new Vector2(2.85 * sin(foe.age * 0.9), 40 + 1.4 * cos(foe.age * 0.76))
      foe.pos.lerp(desired, 1 - Math.exp(-dt * 1.55))
    } else {
      steer(foe, this.enemies, delta, dt)
      this.resolveProps(foe.pos)
      foe.pos.clamp(new Vector2(-4.1, -3), new Vector2(4.1, gate - 1.4))
    }
    const reach = boss ? 19 : foe.kind === 'penitent' ? 9 : foe.kind === 'joined' ? 4.75 : 3.1
    if (foe.cooldown > 0 || foe.hurt > 0 || distance > reach) return
    foe.pattern = nextAttack(foe, distance)
    foe.aim.copy(this.player)
    foe.velocity.set(0, 0)
    const attack = attacks[foe.pattern]
    foe.attack = attack.windup
    foe.cooldown = attack.rest * (boss && foe.health <= 6 ? 0.84 : 1)
    foe.casts++
    this.sound(`${foe.kind}-attack`, this.pan(foe.pos))
    if (foe.pattern === 'slam') this.tell('The Joined  /  Move clear', attack.windup)
  }

  private release(foe: Enemy) {
    const { pattern, pos, aim } = foe
    if (pattern === 'swipe' || pattern === 'lunge') {
      if (pos.distanceTo(this.player) < 2 && aim.distanceTo(this.player) < 1.6)
        this.hurt(pattern === 'lunge' ? 16 : 12)
      return
    }
    if (pattern === 'slam') {
      this.sound('gate', this.pan(aim))
      this.stain(aim, 6, 2.95)
      this.burst(aim, 0.2, 6, 2)
      this.effects.push({ kind: 'cinders', pos: aim.clone(), height: 0.42, age: 0 })
      if (aim.distanceTo(this.player) < 2.15) this.hurt(21)
      return
    }
    if (pattern === 'rupture') {
      this.sound('portal', this.pan(aim))
      this.effects.push({ pos: aim.clone(), age: 0, height: 1, kind: 'plasma' })
      if (aim.distanceTo(this.player) < 2.15) this.hurt(24)
      return
    }
    const boss = foe === this.boss
    const direction = aim.clone().sub(pos).normalize()
    for (const angle of angles(pattern, boss && foe.health <= 6)) {
      const velocity = direction
        .clone()
        .rotateAround(new Vector2(), angle)
        .multiplyScalar(boss ? 7.4 : 5.3)
      this.bolts.push({ pos: pos.clone(), velocity })
    }
    this.sound('deflect', this.pan(pos))
  }

  private resolveProps(pos: Vector2) {
    for (const [id, { x, z, radius }] of fixtures.entries()) {
      if (this.broken.includes(id)) continue
      const offset = pos.clone().sub(new Vector2(x, z))
      if (offset.length() < radius + 0.32) pos.set(x, z).add(offset.setLength(radius + 0.32))
    }
    for (const crate of [...this.crates, ...registers.map((r) => r.pos)]) {
      const offset = pos.clone().sub(crate)
      if (offset.length() < 1.1) pos.copy(crate).add(offset.setLength(1.1))
    }
  }

  private move(input: Input, dt: number) {
    this.yaw += input.yaw
    this.pitch = clamp(this.pitch + input.pitch, -0.76, 0.76)
    const direction = new Vector2(input.right, input.forward).clampLength(0, 1)
    const before = this.player.clone()
    const desired = direction.rotateAround(new Vector2(), -this.yaw).multiplyScalar(4.85)
    this.velocity.lerp(desired, 1 - Math.exp(-dt * (desired.lengthSq() ? 13 : 19)))
    this.player.addScaledVector(this.velocity, dt)
    this.lean = MathUtils.damp(this.lean, input.right * 0.018, 8, dt)
    for (const foe of this.enemies) {
      if (!foe.health) continue
      const away = this.player.clone().sub(foe.pos)
      const gap = foe === this.boss ? 2.8 : foe.kind === 'joined' ? 1.6 : 1.12
      if (away.length() < gap) this.player.copy(foe.pos).add(away.setLength(gap))
    }
    this.resolveProps(this.player)
    const beyond = this.phase === 'boss' || this.phase === 'heart'
    const limit = this.gateLift < 0.85 ? gate - 1.25 : this.phase === 'boss' ? 37 : altar - 1
    this.player.y = clamp(this.player.y, beyond ? gate + 1 : -3, limit)
    const width = Math.abs(this.player.y - gate) < 2 ? 2.25 : 4.25
    this.player.x = clamp(this.player.x, -width, width)
    const moved = before.distanceTo(this.player)
    this.walk += moved
    this.bob = MathUtils.damp(
      this.bob,
      sin(this.walk * 2.25) * 0.043 * Math.min(1, moved / Math.max(0.0001, dt * 3)),
      16,
      dt,
    )
    if (this.walk > this.nextStep) {
      this.nextStep = this.walk + 1.4
      this.sound((['step1', 'step2', 'step3'] as const)[Math.floor(this.walk / 1.4) % 3])
    }
  }

  step(input: Input, dt: number) {
    // Subdivide slow frames without replaying one-shot actions or mouse deltas.
    const count = Math.max(1, Math.ceil(dt * 90))
    const part = { ...input, yaw: input.yaw / count, pitch: input.pitch / count }
    for (let i = 0; i < count; i++) {
      this.advance(part, dt / count, i === 0)
      part.use = false
    }
  }

  private advance(input: Input, dt: number, interact: boolean) {
    if (this.phase === 'dead' || this.phase === 'won' || this.phase === 'choice') return
    this.time += dt
    if (this.time >= this.messageEnd) this.message = ''
    this.move(input, dt)
    this.flash = Math.max(0, this.flash - dt * 6)
    this.hit = Math.max(0, this.hit - dt * 4)
    this.damage = Math.max(0, this.damage - dt * 1.8)
    if (this.bursts.length) this.bursts = this.bursts.filter((b) => this.time - b.at < 1.2)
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

    if (interact) this.collect(input.use && !this.canUse)
    if (this.canUse && input.use) {
      if (this.phase === 'record') {
        this.readRegister()
        return
      }
      if (this.phase === 'heart') {
        this.phase = 'choice'
        this.sound('murmur')
        return
      }
      this.phase = 'cross'
      this.sound('gate')
      this.tell('“Forty-seven. You signed her out. Now sign her back in.”', 4)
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
