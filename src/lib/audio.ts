let ctx: AudioContext | null = null

// Must be called from a user gesture so the finish chime is allowed to play later.
export function unlockAudio() {
  ctx ??= new AudioContext()
  void ctx.resume()
}

export function playChime() {
  if (!ctx) return
  const notes = [880, 1174.66, 1567.98]
  notes.forEach((freq, i) => {
    const start = ctx!.currentTime + i * 0.16
    const osc = ctx!.createOscillator()
    const overtone = ctx!.createOscillator()
    const gain = ctx!.createGain()
    osc.type = 'sine'
    overtone.type = 'triangle'
    osc.frequency.value = freq
    overtone.frequency.value = freq * 2
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.2, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55)
    osc.connect(gain)
    overtone.connect(gain)
    gain.connect(ctx!.destination)
    for (const o of [osc, overtone]) {
      o.start(start)
      o.stop(start + 0.6)
    }
  })
}
