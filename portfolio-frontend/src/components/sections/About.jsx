import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition } from '../../utils/sectionMotion'
import contentService from '../../services/contentService'
import { PROFILE } from '../../data/profile'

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
  
  // State for editable content
  const [aboutContent, setAboutContent] = useState({
    intro: PROFILE.aboutIntro,
    body: PROFILE.aboutBody,
    focus: 'Backend',
  })
  const [loading, setLoading] = useState(true)

  // Fetch content from API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true)
        const data = await contentService.getContentBySection('about')
        const contentMap = {}
        data.forEach(item => {
          contentMap[item.key] = item.value
        })
        
        setAboutContent({
          intro: contentMap['about_intro'] || PROFILE.aboutIntro,
          body: contentMap['about_body'] || PROFILE.aboutBody,
          focus: contentMap['about_focus'] || 'Backend',
        })
      } catch (error) {
        console.error('Failed to fetch about content:', error)
        // Keep defaults on error
      } finally {
        setLoading(false)
      }
    }

    fetchContent()
  }, [])

  // Stats data - now with dynamic focus value
  const stats = [
    { label: 'Public repos (featured)', value: '3', icon: '📦' },
    { label: 'Stack breadth', value: '15+', icon: '⚡' },
    { label: 'Focus', value: aboutContent.focus, icon: '🎯' },
    { label: 'Cadence', value: 'Consistent', icon: '📈' },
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Profile Image Side */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative"
          >
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-accent-purple/20 rounded-full blur-3xl -z-10" />
            
            {/* Image container */}
            <div className="relative group">
              {/* Border animation */}
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-accent-purple to-accent-cyan rounded-2xl opacity-75 blur-sm group-hover:opacity-100 transition-opacity duration-500"
              />
              
              {/* Image placeholder */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-800 border border-white/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Placeholder avatar */}
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                  </div>
                </div>
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium">Building in public</span>
              </motion.div>
            </div>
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
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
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
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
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
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 text-center card-hover"
              >
                <span className="text-3xl mb-2 block">{stat.icon}</span>
                <span className="text-3xl md:text-4xl font-bold gradient-text block mb-1">
                  {stat.value}
                </span>
                <span className="text-dark-400 text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
