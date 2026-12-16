import { Film, type Reel } from './film'
import { Saves } from './saves'
import { restore, type Snapshot } from './snapshot'
import { verdicts, type Verdict } from './census'
import './style.css'
import {
  createIcons,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Pause,
  Zap,
  RotateCw,
  Gamepad2,
  Diamond,
} from 'lucide'
import { score, sound, suspend, toggleMute } from './audio'
import { Controls, el, touch } from './controls'
import { Game } from './game'
import { drawHUD } from './hud'
import { Causeway } from './scene'

createIcons({
  icons: { Volume2, VolumeX, Maximize, Minimize, Pause, Zap, RotateCw, Gamepad2, Diamond },
})
el('embers').style.zIndex = '1'
for (let i = 0; i < 48; i++) {
  const spark = document.createElement('i')
  spark.style.left = Math.random() * 95 + '%'
  spark.style.animationDuration = 6 + Math.random() * 11 + 's'
  spark.style.animationDelay = -Math.random() * 17 + 's'
  el('embers').append(spark)
}

let film: Film | undefined
type Screen = 'film' | 'choice' | 'title' | 'controls' | 'playing' | 'paused' | 'dead' | 'won'
let screen: Screen = 'title'
let game: Game
let scene: Causeway
const controls = new Controls(() => screen === 'playing')
const start = el('start') as HTMLButtonElement
const saves = new Saves(refreshTitle)
function refreshTitle() {
  const slot = saves.slot
  const status = slot?.current.phase === 'won' ? 'Part One complete' : slot ? 'Saved' : ''
  el('saveStatus').textContent = [status, saves.label].filter(Boolean).join('  ·  ')
  el('replay').hidden = !slot || start.disabled
  el('fresh').hidden = !slot || slot.current.phase === 'won'
  if (!start.disabled)
    start.textContent = !slot
      ? 'Begin descent'
      : slot.current.phase === 'won'
        ? 'Play again'
        : 'Continue'
}
refreshTitle()
void saves.start()
const full = el('preference').querySelector('input')!
const title = el('dialog').querySelector('h2')!

const root = document.documentElement
const requestFull =
  root.requestFullscreen?.bind(root) ??
  (root as HTMLElement & { webkitRequestFullscreen?: () => void }).webkitRequestFullscreen?.bind(
    root,
  )
const webkit = document as Document & {
  webkitFullscreenElement?: Element
  webkitExitFullscreen?: () => void
}
const expanded = () => document.fullscreenElement || webkit.webkitFullscreenElement
el('preference').hidden = !requestFull
let hintTimer = 0
function hint(message: string) {
  const hint = el('screenHint')
  hint.textContent = message
  hint.hidden = false
  clearTimeout(hintTimer)
  hintTimer = window.setTimeout(() => (hint.hidden = true), 5000)
}
async function toggleFullscreen() {
  if (!requestFull) {
    hint('For fullscreen on iPhone, use Safari → Share → Add to Home Screen, then launch the icon.')
    return
  }
  try {
    if (expanded()) {
      if (document.exitFullscreen) await document.exitFullscreen()
      else webkit.webkitExitFullscreen?.()
    } else await requestFull()
  } catch {
    hint('Fullscreen unavailable. Open the game directly in your browser.')
  }
}
el('fullscreen').onclick = toggleFullscreen
function updateFullscreen() {
  const active = !!expanded()
  el('fullscreen').setAttribute('aria-pressed', String(active))
  el('preference').hidden = active || !requestFull
  full.checked = active
}
document.addEventListener('fullscreenchange', updateFullscreen)
document.addEventListener('webkitfullscreenchange', updateFullscreen)
function mute() {
  el('audio').setAttribute('aria-pressed', String(toggleMute()))
}
el('audio').onclick = mute

function show(next: Screen) {
  screen = next
  el('embers').style.zIndex = next === 'title' ? '1' : '0'
  controls.reset()
  const playing = next === 'playing'
  el('hud').hidden = !playing
  el('film').hidden = next !== 'film'
  el('menu').hidden = playing || next === 'film'
  el('cover').hidden = next !== 'title' && next !== 'controls'
  el('dialog').hidden = next === 'title'
  el('cover').inert = next !== 'title'
  if (playing) {
    controls.lock()
    return
  }
  if (document.pointerLockElement) document.exitPointerLock()
  if (next === 'film') return
  if (next === 'title') {
    film = undefined
    score('causeway')
    return
  }
  const help = next === 'controls' || next === 'paused'
  el('keys').hidden = !help || touch
  el('touchHelp').hidden = !help || !touch
  el('release').hidden = next !== 'choice'
  el('home').hidden = next === 'controls' || next === 'choice'
  el('kicker').textContent = next === 'won' ? 'Part One complete' : 'The Causeway   /   Part One'
  title.textContent = {
    choice: 'One pulse remains',
    controls: 'Controls',
    paused: 'Paused',
    dead: 'Signal lost',
    won: 'A second heartbeat',
  }[next]
  el('story').textContent =
    next === 'choice'
      ? 'A second heart beats under your ribs. It belongs to Iria.\nThe altar has room for one living name.'
      : next === 'won'
        ? verdicts[game.verdict!]
        : next === 'dead'
          ? 'The gate closes. Another vessel opens its eyes.'
          : ''
  el('continue').textContent =
    next === 'choice'
      ? 'Keep the pulse'
      : next === 'controls'
        ? 'Back'
        : next === 'paused'
          ? 'Resume'
          : next === 'won'
            ? 'Play again'
            : 'Retry checkpoint'
  if (next === 'choice') suspend(true)
  else if (!help) score(next === 'won' ? 'mercy' : 'lost')
}

el('replay').onclick = () => {
  game = new Game(sound)
  score('prologue')
  playScene('prologue', true)
}
function playScene(reel: Reel, replay = false) {
  film = new Film(reel, replay)
  el('filmLabel').textContent =
    reel === 'prologue' ? 'Prologue   /   Hallow Works' : 'Line 02   /   The Custodian'
  show('film')
  showShot(film)
}
function showShot(film: Film) {
  el('caption').textContent = film.shot.caption
  el('shutter').style.opacity = '1'
  sound(film.shot.sound)
}
function endScene() {
  if (screen !== 'film') return
  if (film?.replay) {
    film = undefined
    show('title')
    return
  }
  if (film?.reel === 'prologue') score('causeway')
  film = undefined
  show('playing')
  scene.draw(game)
  drawHUD(game)
}
el('skip').onclick = endScene

function begin(saved?: Snapshot) {
  film = undefined
  if (start.disabled) return

  game = saved ? restore(saved, sound) : new Game(sound)
  game.trace = scene.trace
  if (!saved) saves.save(game, true)
  sound('select')
  score(!saved ? 'prologue' : game.phase === 'boss' ? 'custodian' : 'causeway')
  if (full.checked && !el('preference').hidden && !expanded()) void toggleFullscreen()
  if (saved) scene.draw(game)
  if (!saved) playScene('prologue')
  else show(game.phase === 'choice' ? 'choice' : 'playing')
  lastSave = game.time
}
function pause() {
  if (screen !== 'playing' && screen !== 'film') return
  if (!film) saves.save(game)
  suspend(true)
  sound('pause')
  show('paused')
}
function finish(verdict: Verdict) {
  game.decide(verdict)
  saves.save(game)
  show('won')
}
el('release').onclick = () => finish('release')
function resume() {
  if (screen === 'choice') {
    finish('keep')
    return
  }
  if (screen === 'paused') {
    suspend(false)
    sound('resume')
    show(film ? 'film' : 'playing')
  } else if (screen === 'controls') show('title')
  else if (screen === 'dead') begin(saves.slot?.checkpoint)
  else begin()
}

start.onclick = () => begin(saves.slot?.current.phase === 'won' ? undefined : saves.slot?.current)
el('fresh').onclick = () => begin()
window.addEventListener('pagehide', () => {
  if (screen === 'playing') saves.save(game)
})
el('help').onclick = () => show('controls')
el('pause').onclick = pause
el('continue').onclick = resume
el('home').onclick = () => show('title')
window.addEventListener('keydown', (e) => {
  if (e.repeat) return
  if (screen === 'film' && ['Space', 'Enter', 'Escape'].includes(e.code)) {
    e.preventDefault()
    endScene()
    return
  }
  if (e.code === 'KeyM') mute()
  if (e.code === 'KeyF') void toggleFullscreen()
  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (screen === 'playing' || screen === 'film') pause()
    else if ((screen === 'paused' && e.code === 'KeyP') || screen === 'controls') resume()
  }
})
window.addEventListener('blur', pause)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && screen === 'playing') pause()
})
window.addEventListener('resize', () => {
  scene?.resize()
  if (innerHeight > innerWidth) pause()
})

let lastSave = 0
let last = 0
function animate(now: number) {
  const elapsed = (now - last) / 1000
  const dt = Math.min(0.1, elapsed)
  last = now
  if (screen === 'film' && film) {
    const previous = film.index
    film.advance(Math.min(0.5, elapsed))
    if (!film.shot) endScene()
    else {
      if (previous !== film.index) showShot(film)
      el('shutter').style.opacity = String(film.fade)
      scene.draw(game, film)
    }
  } else if (screen === 'playing') {
    const previous = game.phase
    game.step(controls.read(dt), dt)
    if (game.phase !== previous || game.time - lastSave >= 20) {
      const safe = game.phase !== previous && game.phase !== 'choice'
      saves.save(game, safe)
      lastSave = game.time
    }
    if (game.phase === 'boss' && previous !== 'boss') {
      score('custodian')
      playScene('custodian')
    }
    scene.draw(game)
    drawHUD(game)
    if (game.phase === 'choice' || game.phase === 'won' || game.phase === 'dead') show(game.phase)
  }
  requestAnimationFrame(animate)
}

async function load() {
  try {
    scene = new Causeway(el('world') as HTMLCanvasElement)
    await scene.load()
    start.disabled = false
    refreshTitle()
    requestAnimationFrame(animate)
  } catch (error) {
    console.error(error)
    start.textContent = 'Load failed'
    el('preference').hidden = false
    el('preference').textContent = 'Reload in a browser with WebGL 2 enabled.'
  }
}
void load()
