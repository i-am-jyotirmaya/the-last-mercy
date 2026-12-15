import { capture, decode, type Slot } from './snapshot'
import type { Game } from './game'
const key = 'the-last-mercy:census:v1'
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
}

type Sync = (local?: Slot) => Promise<Slot | undefined>
export class Saves {
  slot?: Slot
  private sync?: Sync
  private busy = false
  private persistent = true
  private status = 'Device saves'
  constructor(private change: () => void) {
    try {
      this.slot = decode(localStorage.getItem(key))
    } catch {
      this.persistent = false
    }
  }
  get label() {
    return this.persistent
      ? this.status
      : 'Device storage unavailable · ' + this.status.replace('Device saves', 'Session only')
  }
  private store(slot: Slot) {
    this.slot = slot
    try {
      localStorage.setItem(key, JSON.stringify(slot))
      this.persistent = true
    } catch {
      this.persistent = false
    }
    this.change()
  }
  save(game: Game, checkpoint = false) {
    if (game.phase === 'dead') return
    const current = capture(game)
    this.store({
      version: 1,
      updatedAt: Math.max(Date.now(), (this.slot?.updatedAt ?? 0) + 1),
      current,
      checkpoint: checkpoint || !this.slot ? current : this.slot.checkpoint,
    })
    void this.reconcile()
  }
  async start() {
    if (!config.projectId) return
    if (!config.apiKey || !config.appId) {
      this.status = 'Incomplete Firebase setup · local only'
      this.change()
      return
    }
    window.addEventListener('online', () => void this.reconcile())
    await this.reconcile()
  }
  private async reconcile() {
    if (this.busy || !config.projectId || !config.apiKey || !config.appId) return
    this.busy = true
    let sent = this.slot
    this.status = 'Syncing…'
    this.change()
    try {
      if (!this.sync) {
        const { connect } = await import('./cloud')
        this.sync = await connect(config)
      }
      const latest = await this.sync(sent)
      // A cloud reply must never roll back a save made while the request was in flight.
      if (latest && latest.updatedAt > (this.slot?.updatedAt ?? 0)) {
        this.store(latest)
        sent = latest
      }
      this.status = 'Cloud connected'
    } catch {
      this.status = 'Cloud unavailable · retry on save'
    } finally {
      this.busy = false
      this.change()
      if (this.slot !== sent) void this.reconcile()
    }
  }
}
