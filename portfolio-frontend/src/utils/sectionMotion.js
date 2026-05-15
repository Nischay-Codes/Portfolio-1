/**
 * Shared motion presets for portfolio sections (consistent easing + in-view tuning).
 */

// Premium easing curves
export const SECTION_EASE = [0.22, 1, 0.36, 1] // smooth entrance
export const SMOOTH_EASE = [0.25, 0.46, 0.45, 0.94] // ultra-smooth transitions
export const BOUNCE_EASE = [0.68, -0.55, 0.265, 1.55] // subtle bounce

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

// Premium hover presets
export const premiumHoverCard = {
  y: -8,
  boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.15)',
}

export const premiumHoverTransition = {
  duration: 0.35,
  ease: SMOOTH_EASE,
}

// Glow animation
export const glowVariants = {
  initial: { opacity: 0.5 },
  animate: {
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Progress bar animation with easing
export const progressVariants = {
  hidden: { width: 0, opacity: 0 },
  visible: (level) => ({
    width: `${level}%`,
    opacity: 1,
    transition: {
      duration: 1.2,
      delay: 0.3,
      ease: SMOOTH_EASE,
    },
  }),
}
