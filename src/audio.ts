import { Howl, Howler } from 'howler'
import cues from './sounds.json'
import effectsUrl from './assets/effects.mp3'
import causeway from './assets/causeway.mp3'
import custodian from './assets/custodian.mp3'
import mercy from './assets/mercy.mp3'
import lost from './assets/lost.mp3'

const music = { causeway, custodian, mercy, lost }
const sprite = Object.fromEntries(
  Object.entries(cues).map(([name, cue]) => [name, cue.at as [number, number]]),
)
const effects = new Howl({ src: [effectsUrl], sprite })
// Reuse one media element so chapter changes keep the original user gesture.
const track = document.body.appendChild(new Audio())
track.preload = 'auto'
track.src = causeway
track.volume = 0.78
let suspended = false
let blocked = false
async function play() {
  try {
    await track.play()
    blocked = false
  } catch (error) {
    if (error instanceof DOMException && error.name === 'NotAllowedError') blocked = true
  }
}
function unlock() {
  if (Howler.ctx?.state === 'suspended') void Howler.ctx.resume()
  if (blocked && !suspended) void play()
}
document.addEventListener('pointerup', unlock)
document.addEventListener('keydown', unlock)

let muted = false

export function toggleMute() {
  muted = !muted
  track.muted = muted
  Howler.mute(muted)
  return muted
}

const variations = [0.95, 1.05, 0.99, 1.08, 0.92, 1.01]
const takes = new Map<string, number>()
export function sound(name: keyof typeof cues, pan = 0) {
  const id = effects.play(name)
  const take = takes.get(name) ?? 0
  takes.set(name, (take + 1) % variations.length)
  const creature = /^(unfinished|penitent|custodian)-/.test(name)
  if (creature || name.startsWith('pulsar') || name.startsWith('step')) {
    const rate = variations[take]
    effects.rate(creature ? 1 + (rate - 1) * 2 : rate, id)
    if (name.endsWith('-attack') && take % 2 === 1) {
      const echo = effects.play(name)
      effects.rate(0.68, echo)
      effects.volume(0.13, echo)
      if (Howler.usingWebAudio) effects.stereo(pan * 0.5, echo)
    }
  }
  effects.volume(cues[name].volume * 0.8, id)
  if (Howler.usingWebAudio) effects.stereo(pan * 0.75, id)
}

export function score(key: keyof typeof music) {
  suspended = false
  if (track.getAttribute('src') !== music[key]) track.src = music[key]
  else track.currentTime = 0
  track.loop = key === 'causeway' || key === 'custodian'
  void play()
}

export function suspend(paused: boolean) {
  suspended = paused
  if (paused) track.pause()
  else void play()
}
