/** Метроном: единый источник времени на AudioContext + lookahead-планировщик клика.
 *  Визуальная синхронизация читает `getBeatIndex()` по rAF (AD-3).
 *  Доля = нота знаменателя размера (длительность задаётся в `start`). */

const SCHEDULE_INTERVAL_MS = 25
const LOOKAHEAD_SEC = 0.1
const CLICK_FREQ = 1000
const CLICK_DECAY_SEC = 0.04
const CLICK_DURATION_SEC = 0.05

export class Metronome {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private startTime = 0
  private beatDuration = 0.5
  private clickEnabled = false
  private schedulerId: number | null = null
  private nextBeat = 0
  private started = false
  private startBeat = 0
  private pausedBeat = 0

  /** Создать/разбудить AudioContext во время жеста пользователя (автоплей-политика). */
  prime(): void {
    this.ensureContext()
  }

  /** beatDuration — длительность одной доли в секундах (с учётом знаменателя размера). */
  start(beatDuration: number): void {
    if (!Number.isFinite(beatDuration) || beatDuration <= 0) return
    this.stop()
    const ctx = this.ensureContext()
    this.beatDuration = beatDuration
    this.startTime = ctx.currentTime
    this.startBeat = this.pausedBeat
    this.nextBeat = this.startBeat
    if (this.masterGain) this.masterGain.gain.setValueAtTime(1, ctx.currentTime)
    this.started = true
    this.schedulerId = setInterval(() => this.schedule(), SCHEDULE_INTERVAL_MS)
  }

  /** Мгновенно глушит клик и фиксирует позицию для возобновления со следующей доли. */
  pause(): void {
    if (this.started && this.ctx && this.masterGain) {
      this.pausedBeat = this.getBeatIndex() + 1
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime)
    }
    this.stop()
  }

  getBeatIndex(): number {
    if (!this.ctx) return 0
    if (!this.started) return this.pausedBeat
    return this.startBeat + Math.floor((this.ctx.currentTime - this.startTime) / this.beatDuration)
  }

  setClickEnabled(enabled: boolean): void {
    this.clickEnabled = enabled
  }

  stop(): void {
    if (this.schedulerId !== null) {
      clearInterval(this.schedulerId)
      this.schedulerId = null
    }
    this.started = false
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.masterGain = this.ctx.createGain()
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private schedule(): void {
    const ctx = this.ctx
    if (!ctx) return
    while (
      this.startTime + (this.nextBeat - this.startBeat) * this.beatDuration <
      ctx.currentTime + LOOKAHEAD_SEC
    ) {
      const time = this.startTime + (this.nextBeat - this.startBeat) * this.beatDuration
      if (this.clickEnabled) this.playClick(time)
      this.nextBeat++
    }
  }

  private playClick(time: number): void {
    const ctx = this.ctx
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = CLICK_FREQ
    gain.gain.setValueAtTime(0.5, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + CLICK_DECAY_SEC)
    osc.connect(gain)
    gain.connect(this.masterGain ?? ctx.destination)
    osc.start(time)
    osc.stop(time + CLICK_DURATION_SEC)
  }
}

export const metronome = new Metronome()
