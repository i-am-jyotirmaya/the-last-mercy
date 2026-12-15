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
  cell(el('weapon'), game.weaponFrame, 3, 3)
  el('weapon').style.transform =
    `translate(${Math.sin(game.time * 1.8) * 0.4 + flash * 2}vh,${Math.sin(game.time * 2) * 0.4 + game.bob * 16 + flash * 4}vh)`
  el('flash').style.opacity = String(flash + game.power * 0.33)
  el('injury').style.opacity = String(damage)
  el('beam').style.opacity = String(Math.max(0, flash * 1.5 - 0.5))
  const width = Math.min(innerWidth * 0.52, innerHeight * 0.85)
  const dx = innerWidth * 0.5 + innerHeight * 0.015 - width * 0.82
  const dy = innerHeight * 0.53 - width * 0.49
  el('beam').style.width = Math.hypot(dx, dy) + 'px'
  el('beam').style.transform = `rotate(${Math.atan2(dy, dx)}rad)`
  el('reticle').classList.toggle('hit', game.hit > 0)
  el('reticle').classList.toggle('target', !!game.target)
  text(el('objective'), game.objective)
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
  el('use').hidden = !game.canUse
  text(el('use'), (touch ? '' : '[E]  ') + (game.phase === 'seal' ? 'Break seal' : 'Listen'))
  const marker = el('marker')
  marker.hidden = game.destination === null || game.canUse
  if (game.destination !== null) {
    const dz = game.destination - player.y
    const angle = Math.atan2(-player.x, dz) - game.yaw
    const direction = Math.atan2(Math.sin(angle), Math.cos(angle))
    const offset =
      Math.tan(Math.min(Math.abs(direction), 1.48)) * Math.sign(direction) * innerHeight * 0.8
    const limit = innerWidth * 0.42
    marker.style.left = innerWidth * 0.5 + Math.min(limit, Math.max(-limit, offset)) + 'px'
    const distance = Math.ceil(Math.hypot(player.x, dz))
    text(
      marker.querySelector('span')!,
      `${offset < -limit ? '‹ ' : ''}${distance} m${offset > limit ? ' ›' : ''}`,
    )
  }
}
