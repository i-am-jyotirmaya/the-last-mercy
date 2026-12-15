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
let current: Howl | undefined
let muted = false

export function toggleMute() {
  muted = !muted
  Howler.mute(muted)
  return muted
}

export function sound(name: keyof typeof cues, pan = 0) {
  const id = effects.play(name)
  effects.volume(cues[name].volume * 0.8, id)
  if (Howler.usingWebAudio) effects.stereo(pan * 0.75, id)
}

export function score(key?: keyof typeof music) {
  current?.unload()
  current = undefined
  if (!key) return
  current = new Howl({
    src: [music[key]],
    loop: key === 'causeway' || key === 'custodian',
    volume: 0.48,
  })
  current.play()
}

export function suspend(paused: boolean) {
  if (paused) current?.pause()
  else if (!current?.playing()) current?.play()
}
