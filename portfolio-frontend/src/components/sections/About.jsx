import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, GitBranch, Layers, Package, Target, TrendingUp, Terminal } from 'lucide-react'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition, SMOOTH_EASE, premiumHoverCard, premiumHoverTransition } from '../../utils/sectionMotion'
import { CONTENT } from '../../data/content'
import { PROFILE } from '../../data/profile'
import profileImage from '../../assets/nischay-profile.jpg'

/**
 * About Section Component
 * Personal introduction with:
 * - Animated profile image
 * - Bio with scroll-triggered reveal
 * - Stats counter animation
 * - Download resume button
 */
const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  const aboutContent = {
    intro: CONTENT.aboutIntro,
    body: CONTENT.aboutBody,
    focus: CONTENT.aboutFocus,
  }

  // Stats data - now with dynamic focus value
  const stats = [
    { label: 'Public repos (featured)', value: '3', Icon: Package },
    { label: 'Stack breadth', value: '15+', Icon: Layers },
    { label: 'Focus', value: aboutContent.focus, Icon: Target },
    { label: 'Cadence', value: 'Consistent', Icon: TrendingUp },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: SECTION_EASE,
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: -50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: SECTION_EASE,
      },
    },
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Subtle depth layering for cinematic feel */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary-500/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-0 w-2/3 h-96 bg-gradient-to-l from-accent-purple/3 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_30%)]" />
        <div className="absolute left-16 top-24 w-1.5 h-1.5 rounded-full bg-white/30 blur-sm animate-[pulse_2s_ease-in-out_infinite]" />
        <div className="absolute right-20 top-32 w-2 h-2 rounded-full bg-white/20 blur-sm animate-[pulse_2.4s_ease-in-out_infinite]" />
        <div className="absolute left-1/4 bottom-20 w-24 h-24 rounded-full bg-primary-500/8 blur-3xl animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute right-1/4 bottom-16 w-20 h-20 rounded-full bg-accent-purple/8 blur-3xl animate-[float_12s_ease-in-out_infinite]" />
      </div>

      <div className="w-full max-w-6xl mx-auto relative z-10">
        {/* Section Header - improved spacing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={sectionHeaderTransition()}
          className="text-center mb-20"
        >
          <span className="text-primary-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 block">
            Get to know me
          </span>
          <h2 className="section-title">
            <span className="text-white">About </span>
            <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle mx-auto">
            What I build, how I think, and what I am working toward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
{/* Profile Card Side - Premium Modern */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-6 right-0 w-40 h-40 bg-accent-purple/10 rounded-full blur-3xl -z-10" />

            <motion.div
              whileHover={{ ...premiumHoverCard, scale: 1.04, rotateX: 1, rotateY: 1, rotateZ: 0 }}
              transition={premiumHoverTransition}
              style={{ perspective: 1200 }}
              className="relative max-w-[300px] rounded-[28px] border border-white/10 hover:border-primary-500/30 bg-dark-950/80 hover:bg-dark-950/95 p-6 shadow-2xl hover:shadow-2xl hover:shadow-primary-500/15 overflow-hidden transition-all duration-300 group"
            >
              {/* Premium glow effect on hover */}
              <motion.div
                className="absolute -inset-px bg-gradient-to-r from-primary-500/0 via-primary-500/8 to-primary-500/0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ pointerEvents: 'none' }}
              />

              {/* Floating subtle glow background */}
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary-500/5 blur-2xl group-hover:bg-primary-500/10 transition-colors duration-300" />

              <div className="relative z-10 flex flex-col items-center gap-5">
                {/* Profile Image - With premium glow on hover */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-40 h-40 rounded-full overflow-hidden border border-white/10 group-hover:border-primary-500/30 bg-white/5 shadow-[0_20px_60px_-40px_rgba(99,102,241,0.6)] group-hover:shadow-[0_30px_80px_-30px_rgba(99,102,241,0.8)] transition-all duration-300"
                >
                  <img
                    src={profileImage}
                    alt={`${PROFILE.name} profile`}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full ring ring-primary-500/20 group-hover:ring-primary-500/40 transition-all duration-300"
                    animate={isInView ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </motion.div>

                {/* Clean Copy - Minimal, Elegant */}
                <div className="text-center space-y-4 w-full">
                  <div className="space-y-2">
                    <p className="text-sm font-light text-dark-300 leading-relaxed group-hover:text-dark-200 transition-colors duration-300">
                      Building reliable full-stack systems with a focus on backend architecture and practical engineering.
                    </p>
                  </div>

                  <div className="space-y-1 text-xs text-dark-400 group-hover:text-dark-300 transition-colors duration-300">
                    <p className="font-medium tracking-wide">Java • React • Node.js • PostgreSQL</p>
                    <p className="text-dark-500">Focused on scalable, maintainable code</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side - improved spacing */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            {/* Bio - enhanced typography */}
            <motion.div variants={itemVariants} className="space-y-5">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                I'm {PROFILE.name.split(' ')[0]},{' '}
                <span className="gradient-text">full-stack engineer + systems builder</span>
              </h3>
              
              <p className="text-dark-300 text-base md:text-lg leading-relaxed font-light">
                {aboutContent.intro}
              </p>
              
              <p className="text-dark-300 text-base md:text-lg leading-relaxed font-light">
                {aboutContent.body}
              </p>
            </motion.div>

            {/* Quick Info - improved grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6 py-2"
            >
              {[
                { label: 'Name', value: PROFILE.name },
                { label: 'Role', value: PROFILE.title },
                { label: 'LinkedIn', value: 'in/nischay-kumar26' },
                { label: 'Location', value: PROFILE.location },
              ].map((info, index) => (
                <div key={index} className="space-y-1">
                  <span className="text-dark-500 text-sm">{info.label}</span>
                  <p className="text-white text-sm font-medium">{info.value}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2"
              >
                <span>GitHub</span>
                <GitBranch className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const StatIcon = stat.Icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass p-6 text-left card-hover border border-white/10"
                >
                  <StatIcon className="w-10 h-10 text-primary-400 mb-4" />
                  <span className="text-3xl md:text-4xl font-bold gradient-text block mb-2">
                    {stat.value}
                  </span>
                  <span className="text-dark-400 text-sm">{stat.label}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
