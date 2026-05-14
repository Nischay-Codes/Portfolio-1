import { useEffect, useRef, useState } from 'react'

/**
 * useScrollAnimation Hook
 * Triggers animations when element enters viewport
 * 
 * @param {number} threshold - Percentage of element visible before triggering (0-1)
 * @returns {Object} - { ref, isInView, scrollProgress }
 * 
 * @example
 * const { ref, isInView } = useScrollAnimation(0.2)
 * <motion.div ref={ref} animate={isInView ? 'visible' : 'hidden'} />
 */
const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Update inView state
        setIsInView(entry.isIntersecting)
        
        // Calculate scroll progress (0 to 1)
        if (entry.isIntersecting) {
          const progress = Math.min(1, Math.max(0, 
            (1 - entry.intersectionRatio) * -1 + 1
          ))
          setScrollProgress(progress)
        }
      },
      {
        threshold: [0, threshold, 0.25, 0.5, 0.75, 1],
        rootMargin: '-50px',
      }
    )

    observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [threshold])

  return { ref, isInView, scrollProgress }
}

export default useScrollAnimation
