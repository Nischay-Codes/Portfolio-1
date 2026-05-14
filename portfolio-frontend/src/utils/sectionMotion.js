/**
 * Shared motion presets for portfolio sections (consistent easing + in-view tuning).
 */
export const SECTION_EASE = [0.22, 1, 0.36, 1]

/** Slightly tighter margin for smooth early trigger */
export const SECTION_INVIEW = { once: true, margin: '-60px 0px -60px 0px' }

export const sectionHeaderTransition = (duration = 0.55) => ({
  duration,
  ease: SECTION_EASE,
})

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0.08) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren, delayChildren },
  },
})

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: SECTION_EASE },
  },
}
