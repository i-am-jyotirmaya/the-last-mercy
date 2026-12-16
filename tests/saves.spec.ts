import { test, expect } from '@playwright/test'
import { capture, decode, restore } from '../src/snapshot'
import { Game } from '../src/game'
const silent = () => {}
const idle = { forward: 0, right: 0, yaw: 0, pitch: 0, use: false, fire: false }

test('reload during an attack preserves the boss, projectile path, records and loot', () => {
  const game = new Game(silent)
  game.phase = 'boss'
  game.enemies = [game.boss]
  game.boss.age = 3
  game.player.set(1, 30)
  game.gateLift = 1
  game.records = [1, 0]
  game.kits.pop()
  game.ward = 42
  for (let i = 0; i < 22; i++) game.step(idle, 0.05)
  expect(game.bolts.length).toBe(3)
  const saved = capture(game)
  const loaded = decode(
    JSON.stringify({ version: 1, updatedAt: 100, current: saved, checkpoint: saved }),
  )
  const copy = restore(loaded!.current, silent)
  expect(copy.boss).toBe(copy.enemies[0])
  for (let i = 0; i < 20; i++) {
    game.step(idle, 0.05)
    copy.step(idle, 0.05)
  }
  expect(capture(copy)).toEqual(capture(game))
})

test('corrupt and incompatible slots are ignored', () => {
  expect(decode('{')).toBeUndefined()
  expect(decode('{"version":2}')).toBeUndefined()
  const current = { ...capture(new Game(silent)), phase: 'record', records: [0, 1] }
  expect(
    decode(JSON.stringify({ version: 1, updatedAt: 1, current, checkpoint: current })),
  ).toBeUndefined()
})
test('a finished choice survives reload and cannot trigger another part', () => {
  for (const verdict of ['keep', 'release'] as const) {
    const game = new Game(silent)
    game.phase = 'choice'
    game.decide(verdict)
    const copy = restore(capture(game), silent)
    copy.step({ ...idle, use: true }, 0.1)
    expect(copy.phase).toBe('won')
    expect(copy.verdict).toBe(verdict)
  }
})

test('existing saves gain empty damage history', () => {
  const current = JSON.parse(JSON.stringify(capture(new Game(silent))))
  delete current.broken
  delete current.scars
  const slot = decode(JSON.stringify({ version: 1, updatedAt: 1, current, checkpoint: current }))
  expect(slot?.current.scars).toEqual([])
  expect(slot?.checkpoint.broken).toEqual([])
})
