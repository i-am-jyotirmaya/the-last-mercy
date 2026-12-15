import { el, touch } from './controls'
import type { Game } from './game'

function cell(element: HTMLElement, index: number, columns: number, rows: number) {
  element.style.backgroundPosition = `${(100 * (index % columns)) / (columns - 1)}% ${(100 * Math.floor(index / columns)) / (rows - 1)}%`
}

function text(element: Element, value: string) {
  if (element.textContent !== value) element.textContent = value
}

export function drawHUD(game: Game) {
  const { health, flash, damage, player } = game
  drawPulsar(game)
  el('flash').style.opacity = String(flash + game.power * 0.33)
  el('injury').style.opacity = String(damage)
  text(el('ward'), game.ward ? '✦ ' + game.ward : '')
  el('loot').hidden = !game.loot
  text(el('loot'), game.loot)
  el('reticle').classList.toggle('hit', game.hit > 0)
  el('reticle').classList.toggle('target', !!game.target)
  text(el('objective'), game.objective)
  el('reticle').style.setProperty('--charge', game.power * 360 + 'deg')
  const boss = game.boss
  const warning = game.phase === 'boss' && boss.attack > 0
  el('attack').hidden = !warning
  if (warning)
    text(
      el('attack'),
      boss.pattern === 'rupture'
        ? 'Leave the circle'
        : boss.pattern === 'fan'
          ? 'Dodge the fan'
          : 'Sidestep',
    )

  text(el('subtitles'), game.message)
  el('boss').hidden = game.phase !== 'boss'
  const bossMeter = el('boss').querySelector('meter')!
  bossMeter.max = game.boss.maxHealth
  bossMeter.value = game.boss.health
  el('health').querySelector('meter')!.value = health
  text(el('health').querySelector('strong')!, String(health))
  cell(
    el('face'),
    !health ? 7 : damage > 0.3 ? 3 : health < 25 ? 6 : health < 50 ? 5 : health < 75 ? 4 : 0,
    4,
    2,
  )
  el('use').hidden = !game.action
  text(el('use'), (touch ? '' : '[E]  ') + game.action)
  const threats = game.enemies.filter((e) => e.health > 0)
  let left = false,
    right = false
  const edge = Math.atan((innerWidth / innerHeight) * 0.61)
  for (const foe of threats) {
    const angle = Math.atan2(foe.pos.x - player.x, foe.pos.y - player.y) - game.yaw
    const relative = Math.atan2(Math.sin(angle), Math.cos(angle))
    if (relative < -edge) left = true
    if (relative > edge) right = true
  }
  el('threatLeft').hidden = !left
  el('threatRight').hidden = !right
  const marker = el('marker')
  marker.hidden = game.destination === null || game.canUse
  if (game.destination !== null) {
    const dz = game.destination - player.y
    const angle = Math.atan2(game.destinationX - player.x, dz) - game.yaw
    const direction = Math.atan2(Math.sin(angle), Math.cos(angle))
    const offset =
      Math.tan(Math.min(Math.abs(direction), 1.48)) * Math.sign(direction) * innerHeight * 0.8
    const limit = innerWidth * 0.42
    marker.style.left = innerWidth * 0.5 + Math.min(limit, Math.max(-limit, offset)) + 'px'
    const distance = Math.ceil(Math.hypot(player.x - game.destinationX, dz))
    text(
      marker.querySelector('span')!,
      `${offset < -limit ? '‹ ' : ''}${distance} m${offset > limit ? ' ›' : ''}`,
    )
  }
}

// The atlas barrel runs down-right at ~31 degrees. Keep the muzzle on that
// line from the reticle, independent of aspect ratio and recoil.
const sparks = Array.from({ length: 14 }, () => el('coil').appendChild(document.createElement('i')))
function drawPulsar(game: Game) {
  const { time, flash, power, bob } = game
  const weapon = el('weapon')
  const index = game.weaponFrame
  cell(weapon, index, 3, 3)
  const size = Math.min(innerWidth * 0.6, innerHeight * 0.83)
  const breath = Math.sin(time * 2.2) * 0.012 + Math.sin(time * 1.1) * 0.005
  const distance = size * (0.255 + (breath + bob * 0.36) * (1 - power) + flash * 0.049)
  const dx = distance,
    dy = distance * 0.6
  const muzzleX = index === 4 ? 0.197 : 0.15
  const muzzleY = index === 4 ? 0.235 : 0.159
  weapon.style.width = size + 'px'
  weapon.style.filter = 'brightness(' + (1 + power * 0.28 + flash * 0.45) + ')'
  weapon.style.transform = `translate(${dx - size * muzzleX}px,${dy - size * muzzleY}px)`
  const beam = el('beam')
  beam.style.opacity = String(Math.max(0, flash * 1.5 - 0.5))
  beam.style.width = Math.hypot(dx, dy) + 'px'
  beam.style.transform = 'rotate(' + Math.atan(0.6) + 'rad)'
  const coil = el('coil')
  coil.style.opacity = String(0.68 + power * 0.62 + flash)
  sparks.forEach((spark, i) => {
    const phase = (time * (0.48 + (i % 3) * 0.08) + i / sparks.length) % 1
    const angle = time * 4 + phase * 10 + i * 2.4
    const radius = 0.105 + 0.035 * power + 0.08 * flash
    const along = 0.29 * (1 - phase)
    const across = radius * Math.sin(angle)
    const x = along - across * 0.52 + radius * 0.32 * Math.cos(angle)
    const y = along * 0.6 + across * 0.86
    spark.style.transform = `translate(${x * size}px,${y * size}px) scale(${Math.sin(phase * Math.PI) * (1 + power)})`
    spark.style.opacity = Math.cos(angle) < 0 ? '0.15' : '1'
  })
}
