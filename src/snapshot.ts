import { fixtures, scarLimit } from './level'
import { z } from 'zod'
import { Vector2 } from 'three'
import { Game } from './game'
import { attacks } from './encounters'

// Whitelist simulation data. Keep rendering, audio and input objects out of saves.
const n = z.number()
const point = z.object({ x: n, y: n })
const positions = z.array(point).max(16)
const vitality = n.int().min(0).max(100)
const actor = z.object({
  kind: z.enum(['unfinished', 'penitent', 'custodian', 'joined']),
  pos: point,
  velocity: point,
  aim: point,
  pattern: z.enum(attacksToNames()),
  casts: n,
  seed: n,
  stride: n,
  size: n.positive(),
  health: vitality,
  maxHealth: vitality,
  speed: n,
  hurt: n,
  attack: n,
  cooldown: n,
  age: n,
  death: n,
})
function attacksToNames() {
  return Object.keys(attacks) as (keyof typeof attacks)[]
}
const snapshot = z
  .object({
    phase: z.enum(['hunt', 'record', 'defend', 'seal', 'cross', 'boss', 'heart', 'choice', 'won']),
    records: z.array(z.union([z.literal(0), z.literal(1)])).max(2),
    verdict: z.enum(['keep', 'release']).optional(),
    time: n.nonnegative(),
    player: point,
    health: vitality.min(1),
    ward: vitality,
    yaw: n,
    pitch: n,
    gateLift: n.min(0).max(1),
    kills: n,
    walk: n,
    charge: n,
    cooldown: n,
    message: z.string().max(500),
    messageEnd: n,
    enemies: z.array(actor).min(1).max(9),
    broken: z.array(n.int().min(0).lt(fixtures.length)).max(fixtures.length).default([]),
    scars: z
      .array(
        z.object({
          point: z.array(n).length(3),
          normal: z.array(n).length(3),
          doorLift: n.optional(),
          cell: z.union([z.literal(0), z.literal(3), z.literal(5), z.literal(6), z.literal(8)]),
          size: n.positive().max(4),
          at: n.nonnegative(),
        }),
      )
      .max(scarLimit)
      .default([]),
    kits: positions,
    crates: positions,
    cells: positions,
    bolts: z.array(z.object({ pos: point, velocity: point })).max(48),
  })
  .refine((s) => {
    if (new Set(s.records).size !== s.records.length) return false
    if (s.phase === 'record' && s.records.length === 2) return false
    if (s.phase === 'won' && !s.verdict) return false
    if (s.phase === 'boss' && !s.enemies.some((e) => e.kind === 'custodian' && e.health > 0))
      return false
    return true
  })
export type Snapshot = z.infer<typeof snapshot>
export function capture(game: Game) {
  return snapshot.parse(game)
}

function vector(p: { x: number; y: number }) {
  return new Vector2(p.x, p.y)
}
export function restore(saved: Snapshot, sound: ConstructorParameters<typeof Game>[0]) {
  const game = new Game(sound)
  const { enemies, bolts, kits, crates, cells, player, ...state } = snapshot.parse(saved)
  Object.assign(game, state)
  game.player = vector(player)
  game.crates = crates.map(vector)
  game.cells = cells.map(vector)
  game.kits = kits.map(vector)
  game.enemies = enemies.map((e) => ({
    ...e,
    pos: vector(e.pos),
    velocity: vector(e.velocity),
    aim: vector(e.aim),
  }))
  game.boss = game.enemies.find((e) => e.kind === 'custodian') ?? game.boss
  game.bolts = bolts.map((b) => ({ pos: vector(b.pos), velocity: vector(b.velocity) }))
  return game
}

const slot = z.object({
  version: z.literal(1),
  updatedAt: n.int().positive(),
  current: snapshot,
  checkpoint: snapshot,
})
export type Slot = z.infer<typeof slot>
export function decode(raw: string | null): Slot | undefined {
  if (!raw) return
  try {
    return slot.safeParse(JSON.parse(raw)).data
  } catch {
    return
  }
}
