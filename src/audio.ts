import { Howl, Howler } from 'howler'
import cues from './sounds.json'
import joinedUrl from './assets/joined.mp3'
import ventsUrl from './assets/vents.mp3'
import effectsUrl from './assets/effects.mp3'
import causeway from './assets/causeway.mp3'
import custodian from './assets/custodian.mp3'
import mercy from './assets/mercy.mp3'
import lost from './assets/lost.mp3'

import prologue from './assets/prologue.mp3'
const music = { prologue, causeway, custodian, mercy, lost }
const sprite = Object.fromEntries(
  Object.entries(cues).map(([name, cue]) => [name, cue.at as [number, number]]),
)
const effects = new Howl({ src: [effectsUrl], sprite })
const joined = new Howl({ src: [joinedUrl], sprite })
const vents = new Howl({ src: [ventsUrl], loop: true, volume: 0.29 })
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
  const bank = name.startsWith('joined-') ? joined : effects
  const id = bank.play(name)
  const take = takes.get(name) ?? 0
  takes.set(name, (take + 1) % variations.length)
  const creature = /^(unfinished|penitent|custodian|joined)-/.test(name)
  if (creature || name.startsWith('pulsar') || name.startsWith('step')) {
    const rate = variations[take]
    bank.rate(creature ? 1 + (rate - 1) * 2 : rate, id)
    if (name.endsWith('-attack') && take % 2 === 1) {
      const echo = bank.play(name)
      bank.rate(0.68, echo)
      bank.volume(0.13, echo)
      if (Howler.usingWebAudio) bank.stereo(pan * 0.5, echo)
    }
  }
  bank.volume(cues[name].volume * 0.8, id)
  if (Howler.usingWebAudio) bank.stereo(pan * 0.75, id)
}

export function score(key: keyof typeof music) {
  suspended = false
  if (track.getAttribute('src') !== music[key]) track.src = music[key]
  else track.currentTime = 0
  track.loop = key === 'causeway' || key === 'custodian'
  if (track.loop || key === 'prologue') {
    if (!vents.playing()) vents.play()
  } else vents.stop()
  void play()
}

export function suspend(paused: boolean) {
  suspended = paused
  if (paused) {
    track.pause()
    vents.pause()
  } else {
    void play()
    if ((track.loop || track.getAttribute('src') === prologue) && !vents.playing()) vents.play()
  }
}
