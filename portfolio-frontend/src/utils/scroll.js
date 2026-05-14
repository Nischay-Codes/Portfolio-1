const DEFAULT_SCROLL_OFFSET_PX = 88

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getScrollOffsetPx(customOffsetPx) {
  if (typeof customOffsetPx === 'number') return customOffsetPx
  if (typeof document === 'undefined') return DEFAULT_SCROLL_OFFSET_PX
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim()
  const parsed = raw ? Number.parseFloat(raw) : Number.NaN
  if (Number.isFinite(parsed)) return parsed
  return DEFAULT_SCROLL_OFFSET_PX
}

/**
 * Premium-feeling, offset-aware hash scrolling.
 * - Uses requestAnimationFrame to avoid layout thrash.
 * - Respects reduced-motion.
 * - Applies an offset so anchored sections don't hide under the fixed navbar.
 */
export function scrollToHash(hash, opts = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (!hash || typeof hash !== 'string' || !hash.startsWith('#')) return

  const el = document.querySelector(hash)
  if (!el) return

  const offsetPx = getScrollOffsetPx(opts.offsetPx)
  const behavior = opts.behavior ?? (prefersReducedMotion() ? 'auto' : 'smooth')

  // Use RAF to ensure we read layout after potential state updates.
  window.requestAnimationFrame(() => {
    const rect = el.getBoundingClientRect()
    const top = rect.top + window.scrollY - offsetPx
    window.scrollTo({ top: Math.max(0, top), behavior })
  })
}

