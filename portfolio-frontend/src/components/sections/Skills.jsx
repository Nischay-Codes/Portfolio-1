import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition } from '../../utils/sectionMotion'
import skillService from '../../services/skillService'

/**
 * Skills Section Component
 * Showcases technical skills with:
 * - Category filtering
 * - Animated progress bars
 * - Hover effects on cards
 * - Scroll-triggered animations
 */
const Skills = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  // Active category filter
  const [activeCategory, setActiveCategory] = useState('all')
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  // Categories for filtering
  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools' },
  ]

  // Fetch skills from API
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true)
        const data = await skillService.getSkills()
        // Sort by display_order, then by name
        const sorted = data.sort((a, b) => {
          if (a.display_order !== b.display_order) {
            return a.display_order - b.display_order
          }
          return a.name.localeCompare(b.name)
        })
        setSkills(sorted)
      } catch (error) {
        console.error('Failed to fetch skills:', error)
        setSkills([])
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [])

  // Filter skills based on active category
  const filteredSkills = activeCategory === 'all'
    ? skills
    : skills.filter(skill => skill.category === activeCategory)

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: SECTION_EASE,
      },
    },
  }

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1,
        delay: 0.3,
        ease: SECTION_EASE,
      },
    }),
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section min-h-screen relative overflow-hidden"
    >
      {/* Subtle depth layering */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute top-20 right-0 w-1/2 h-96 bg-gradient-to-l from-accent-cyan/4 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-0 w-2/3 h-80 bg-gradient-to-t from-primary-500/3 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header - improved spacing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={sectionHeaderTransition()}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 block">
            What I work with
          </span>
          <h2 className="section-title">
            <span className="text-white">My </span>
            <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Full-stack + systems + AI—the technologies I use to ship real work.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...sectionHeaderTransition(), delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 text-dark-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              layout
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass p-5 group cursor-default"
            >
              {/* Skill Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </span>
                  <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <span className="text-sm font-bold text-primary-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                <motion.div
                  custom={skill.level}
                  variants={progressVariants}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  style={{ width: 0 }}
                />
              </div>

              {/* Category Badge */}
              <div className="mt-3 flex justify-end">
                <span className="text-xs text-dark-500 capitalize px-2 py-1 bg-white/5 rounded">
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...sectionHeaderTransition(), delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-dark-400 text-sm">
            Pushing deeper on{' '}
            <span className="text-primary-400">cloud</span>,{' '}
            <span className="text-accent-purple">system design</span>, and production-minded backend patterns.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
