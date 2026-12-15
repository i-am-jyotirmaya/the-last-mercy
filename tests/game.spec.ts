import { test, expect } from '@playwright/test'
import { Game, gate, type Input } from '../src/game'

const idle: Input = { forward: 0, right: 0, yaw: 0, pitch: 0, fire: false, use: false }

test('the seal blocks early entry and a lost vessel cannot keep moving', () => {
  const game = new Game(() => {})
  for (let i = 0; i < 60; i++)
    game.step({ ...idle, forward: 1, right: i < 12 ? 1 : 0, use: true }, 0.1)
  expect(game.player.y).toBeLessThan(gate)
  expect(game.phase).toBe('hunt')
  for (let i = 0; i < 500; i++) game.step(idle, 0.1)
  expect(game.phase).toBe('dead')
  const end = game.player.clone()
  game.step({ ...idle, forward: 1 }, 0.1)
  expect(game.player).toEqual(end)
})

test('a tap finishes one charge, a miss does no damage and healing is single use', () => {
  const game = new Game(() => {})
  game.step({ ...idle, fire: true, yaw: Math.PI }, 0.05)
  for (let i = 0; i < 20; i++) game.step(idle, 0.05)
  expect(game.enemies[0].health).toBe(2)
  game.step({ ...idle, fire: true, yaw: -Math.PI }, 0.05)
  for (let i = 0; i < 20; i++) game.step(idle, 0.05)
  expect(game.enemies[0].health).toBe(1)
  game.player.copy(game.kits[0])
  game.health = 50
  game.step(idle, 0.05)
  game.step(idle, 0.05)
  expect(game.health).toBe(85)
  expect(game.kits).toHaveLength(1)
})

test('a single run can finish both encounters and reach the altar', () => {
  const game = new Game(() => {})
  const reached = new Set<string>()
  for (let i = 0; i < 1000; i++) {
    reached.add(game.phase)
    if (game.phase === 'won' || game.phase === 'dead') break
    if (game.phase === 'choice') {
      game.decide('release')
      continue
    }
    const foe = game.enemies.find((e) => e.health > 0)
    const dx = (foe?.pos.x ?? game.destinationX) - game.player.x
    const dz = (foe?.pos.y ?? game.destination ?? 30) - game.player.y
    const yaw = Math.atan2(dx, dz) - game.yaw
    const dodge = game.bolts.some((b) => b.pos.distanceTo(game.player) < 5)
    const right = dodge ? (game.player.x > 0 ? -1 : 1) : 0
    game.step({ ...idle, fire: !!foe, yaw, right, forward: foe ? 0 : 1, use: game.canUse }, 0.05)
  }
  expect([...reached]).toEqual([
    'hunt',
    'record',
    'defend',
    'seal',
    'cross',
    'boss',
    'heart',
    'choice',
    'won',
  ])
  expect(game.kills).toBe(9)
  expect(game.verdict).toBe('release')
})

test('a nearby crate grants damage protection once and a full-health medkit adds ward', () => {
  const game = new Game(() => {})
  game.player.set(-3.1, 5.6)
  expect(game.action).toBe('Open supplies')
  game.step({ ...idle, use: true }, 0.05)
  expect(game.ward).toBe(30)
  game.step({ ...idle, use: true }, 0.05)
  expect(game.ward).toBe(65)
  expect(game.crates).toHaveLength(1)
  game.cells.push(game.player.clone())
  game.step(idle, 0.05)
  expect(game.ward).toBe(80)
  expect(game.cells).toHaveLength(0)
})

test('approaching a vat from the side stops outside its shell', () => {
  const game = new Game(() => {})
  game.player.set(-2, 10.2)
  for (let i = 0; i < 15; i++) game.step({ ...idle, right: -1 }, 0.05)
  expect(game.player.x).toBeCloseTo(-3.56)
})

test('acceleration and coasting stay consistent across render rates', () => {
  function run(fps: number) {
    const game = new Game(() => {})
    for (let i = 0; i < fps; i++) game.step({ ...idle, forward: 1 }, 1 / fps)
    const atRelease = game.player.y
    for (let i = 0; i < fps / 2; i++) game.step(idle, 1 / fps)
    expect(game.player.y).toBeGreaterThan(atRelease)
    expect(game.velocity.length()).toBeLessThan(0.01)
    return game.player.y
  }
  expect(Math.abs(run(30) - run(120))).toBeLessThan(0.04)
})

test('Custodian commits to a marked location that can be dodged', () => {
  const game = new Game(() => {})
  game.phase = 'boss'
  game.gateLift = 1
  game.player.set(0, 30)
  game.enemies = [game.boss]
  game.boss.age = 3
  game.boss.casts = 1
  game.step(idle, 0.05)
  expect(game.boss.pattern).toBe('rupture')
  for (let i = 0; i < 31; i++) game.step({ ...idle, right: 1 }, 0.05)
  expect(game.health).toBe(100)
  expect(game.boss.aim.x).toBe(0)
})
