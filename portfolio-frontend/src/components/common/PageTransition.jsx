import { motion, useReducedMotion } from 'framer-motion'
import { SECTION_EASE } from '../../utils/sectionMotion'

const transition = {
  duration: 0.42,
  ease: SECTION_EASE,
}

/**
 * Route-level enter/exit wrapper for AnimatePresence + React Router.
 */
const PageTransition = ({ children }) => {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className="w-full">{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={transition}
      className="w-full"
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
