import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { scrollToHash } from '../../utils/scroll'
import { CONTENT } from '../../data/content'
import { PROFILE } from '../../data/profile'
import { SMOOTH_EASE } from '../../utils/sectionMotion'

/**
 * Hero Section Component
 * Cinematic landing section with:
 * - Typing animation
 * - Floating decorative elements
 * - Scroll indicator
 * - Gradient text effects
 */
const Hero = () => {
  const reduceMotion = useReducedMotion()

  // Typing animation state
  const [displayText, setDisplayText] = useState('')
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  // Hero content
  const heroTagline = CONTENT.heroTagline

  // Roles to cycle through
  const roles = PROFILE.heroRoles

  // Stable particles (avoid Math.random() during render)
  const particles = useMemo(() => {
    // Keep count modest for perf; visuals come from gradients + lighting.
    const count = 14
    const seeded = Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random based on index (stable across renders).
      const t = (i + 1) * 97
      const left = (t * 3.17) % 100
      const top = (t * 7.91) % 100
      const size = 1 + ((t * 1.33) % 2) // 1-3px
      const duration = 3.5 + ((t * 0.19) % 3.5)
      const delay = ((t * 0.29) % 2.5)
      const opacity = 0.12 + ((t * 0.01) % 0.18)
      return { left, top, size, duration, delay, opacity }
    })
    return seeded
  }, [])

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    const typingSpeed = isDeleting ? 50 : 95
    const pauseDuration = 2000

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), pauseDuration)
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRoleIndex, roles])

  // Animation variants with improved easing
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: SMOOTH_EASE,
      },
    },
  }

  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const handleCtaScroll = (e, hash) => {
    e.preventDefault()
    scrollToHash(hash)
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Cinematic vignette with multi-layer depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.15),rgba(2,6,23,0.95)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(168,85,247,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,rgba(6,182,212,0.06),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.8%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27160%27 height=%27160%27 filter=%27url(%23n)%27 opacity=%270.55%27/%3E%3C/svg%3E")',
          }}
        />

        {/* Large gradient orbs with enhanced depth */}
        <motion.div
          animate={
            reduceMotion
              ? { opacity: 0.25 }
              : { scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary-500/35 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            reduceMotion
              ? { opacity: 0.18 }
              : { scale: [1.15, 1, 1.15], opacity: [0.18, 0.32, 0.18] }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-accent-purple/32 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            reduceMotion
              ? { opacity: 0.14 }
              : { scale: [1, 1.25, 1], opacity: [0.1, 0.22, 0.1] }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/20 rounded-full blur-3xl"
        />

        {/* Floating particles */}
        {!reduceMotion &&
          particles.map((p, i) => (
            <motion.div
              key={i}
              variants={floatVariants}
              animate="animate"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
              }}
              className="absolute bg-white rounded-full"
            />
          ))}

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Floating geometric outlines and soft blur accents */}
        <div className="absolute top-10 left-12 w-28 h-28 rounded-full border border-accent-purple/20 opacity-70 blur-sm animate-float" />
        <div className="absolute right-12 top-28 w-32 h-32 rounded-[28px] border-2 border-accent-cyan/20 opacity-65 animate-[slowRotate_22s_linear_infinite]" />
        <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-60 h-60 bg-white/5 rounded-full blur-3xl opacity-55 animate-[float_14s_ease-in-out_infinite]" />
      </div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Greeting badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-dark-300">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to opportunities
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 leading-tight tracking-tight"
        >
          <span className="block text-white mb-3">Hi, I'm</span>
          <span className="gradient-text text-shadow">{PROFILE.name}</span>
        </motion.h1>

        {/* Typing animation - enhanced */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white mb-10 h-12"
        >
          <span className="text-primary-400">&lt;</span>
          <span className="ml-1">{displayText}</span>
          <span className="text-primary-400">/&gt;</span>
          <span className="animate-blink ml-1">|</span>
        </motion.div>

        {/* Description - improved typography and spacing */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-dark-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
        >
          {heroTagline}
        </motion.p>

        {/* CTA Buttons - Stronger visual hierarchy and distinction */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleCtaScroll(e, '#projects')}
            className="btn-primary flex items-center gap-2 text-base md:text-lg px-8 py-4 font-semibold shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
          >
            <span>View My Work</span>
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-y-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleCtaScroll(e, '#contact')}
            className="btn-secondary flex items-center gap-2 text-base md:text-lg px-8 py-4 font-semibold border-white/20 hover:border-primary-500/50 transition-colors"
          >
            <span>Get In Touch</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </motion.a>
        </motion.div>
          

        {/* Tech stack badges */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {PROFILE.heroBadges.map(
            (tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-full text-dark-300 hover:border-primary-500/50 hover:text-white transition-all cursor-default"
              >
                {tech}
              </motion.span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator - premium feeling */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          onClick={(e) => handleCtaScroll(e, '#about')}
          className="flex flex-col items-center gap-3 text-dark-400 hover:text-primary-400 transition-colors duration-300 group"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
          <svg
            className="w-5 h-5 group-hover:translate-y-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.a>
      </motion.div>

      {/* Decorative floating elements */}
      {!reduceMotion && (
        <>
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            className="absolute top-20 right-20 w-20 h-20 border border-primary-500/20 rounded-lg hidden lg:block"
          />
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-40 left-20 w-16 h-16 border border-accent-purple/20 rounded-full hidden lg:block"
          />
        </>
      )}
    </section>
  )
}

export default Hero
