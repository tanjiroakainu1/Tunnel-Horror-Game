export function isTouchDevice() {
  if (typeof window === 'undefined') return false
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

export function getTargetPixelRatio() {
  if (typeof window === 'undefined') return 1
  const dpr = window.devicePixelRatio || 1
  return isTouchDevice() ? Math.min(dpr, 1.25) : Math.min(dpr, 1.5)
}

export function getLookSpeed() {
  return isTouchDevice() ? 0.0045 : 0.003
}
