import type { Input } from './game'

export const touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0
export const el = (id: string) => document.getElementById(id)!

export class Controls {
  private keys = new Set<string>()
  private stick = { x: 0, y: 0 }
  private yaw = 0
  private pitch = 0
  private fire = false
  private use = false
  private drag?: { id: number; x: number; y: number }
  private stickId?: number
  private fireId?: number
  private world = el('world')
  private pad = el('stick')
  private nub = this.pad.querySelector('span')!

  constructor(active: () => boolean) {
    document.body.classList.toggle('touch', touch)
    window.addEventListener('keydown', (event) => {
      if (!active()) return
      if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.code))
        event.preventDefault()
      if (event.code === 'KeyE' && !event.repeat) this.use = true
      this.keys.add(event.code)
    })
    window.addEventListener('keyup', (event) => this.keys.delete(event.code))
    this.world.onpointerdown = (event) => {
      if (!active() || event.button !== 0) return
      if (event.pointerType === 'mouse') {
        this.fire = true
        this.lock()
      }
      if (!document.pointerLockElement) {
        this.beginDrag(event)
        this.world.setPointerCapture(event.pointerId)
      }
    }
    this.world.onpointermove = el('fire').onpointermove = (event) => {
      if (
        !active() ||
        document.pointerLockElement ||
        !this.drag ||
        event.pointerId !== this.drag.id
      )
        return
      this.yaw += ((event.clientX - this.drag.x) * 2.5) / innerHeight
      this.pitch -= ((event.clientY - this.drag.y) * 1.65) / innerHeight
      this.beginDrag(event)
    }
    document.addEventListener('mousemove', (event) => {
      if (!active() || !document.pointerLockElement) return
      this.yaw += event.movementX * 0.0024
      this.pitch -= event.movementY * 0.0024
    })
    this.pad.onpointerdown = (event) => {
      this.stickId = event.pointerId
      this.pad.setPointerCapture(event.pointerId)
      this.joystick(event)
    }
    this.pad.onpointermove = (event) => this.joystick(event)
    el('fire').onpointerdown = (event) => {
      this.fire = true
      this.fireId = event.pointerId
      this.beginDrag(event)
      el('fire').setPointerCapture(event.pointerId)
    }
    el('use').onclick = () => {
      this.use = true
    }
    const release = (event: PointerEvent) => {
      if (event.pointerId === this.stickId) this.center()
      if (event.pointerId === this.drag?.id) this.drag = undefined
      if (event.pointerType === 'mouse' || event.pointerId === this.fireId) this.fire = false
    }
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
  }

  lock() {
    if (!touch && !document.pointerLockElement) {
      this.world.requestPointerLock?.()?.catch(() => {
        /* Drag to look is always available. */
      })
    }
  }

  private beginDrag(event: PointerEvent) {
    this.drag = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }

  private joystick(event: PointerEvent) {
    if (this.stickId !== event.pointerId) return
    const rect = this.pad.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    const radius = rect.width * 0.32
    const length = Math.max(radius, Math.hypot(x, y))
    this.stick = { x: x / length, y: y / length }
    this.nub.style.transform = `translate(${radius * this.stick.x}px, ${radius * this.stick.y}px)`
  }
  private center() {
    this.stickId = undefined
    this.stick = { x: 0, y: 0 }
    this.nub.style.transform = ''
  }

  reset() {
    this.keys.clear()
    this.center()
    this.drag = this.fireId = undefined
    this.fire = this.use = false
    this.yaw = this.pitch = 0
  }

  read(dt: number): Input {
    const key = (code: string) => Number(this.keys.has(code))
    const input = {
      forward: key('KeyW') - key('KeyS') - this.stick.y,
      right: key('KeyD') - key('KeyA') + this.stick.x,
      yaw: this.yaw + (key('ArrowRight') - key('ArrowLeft')) * dt * 1.7,
      pitch: this.pitch + (key('ArrowUp') - key('ArrowDown')) * dt,
      fire: this.fire || this.keys.has('Space'),
      use: this.use,
    }
    this.yaw = this.pitch = 0
    this.use = false
    return input
  }
}
