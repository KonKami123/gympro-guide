export function tapHaptic() {
  try {
    navigator.vibrate?.(8)
  } catch {
    // Not available in every browser or embedding context.
  }
}
