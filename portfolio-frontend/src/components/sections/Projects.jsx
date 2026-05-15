import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, ExternalLink, GitBranch, Laptop } from 'lucide-react'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition, SMOOTH_EASE, premiumHoverCard, premiumHoverTransition } from '../../utils/sectionMotion'
import { PROFILE } from '../../data/profile'
import { PROJECTS } from '../../data/projects'

/**
 * Projects Section Component
 * Local project grid with:
 * - Category filtering
 * - Animated cards with hover effects
 * - Featured project highlight
 */
const Projects = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  const [activeFilter, setActiveFilter] = useState('all')
  const projects = PROJECTS

  // Filter categories
  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'systems', label: 'Systems / IoT' },
    { id: 'web', label: 'Full-Stack Web' },
  ]

  // Filter projects by category
  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: SECTION_EASE,
      },
    },
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section min-h-screen relative overflow-hidden"
    >
      {/* Subtle depth layering */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-96 h-96 bg-gradient-to-b from-accent-purple/4 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-full h-80 bg-gradient-to-t from-primary-500/3 via-transparent to-transparent" />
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
            My Work
          </span>
          <h2 className="section-title">
            <span className="text-white">Featured </span>
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Systems and products I've designed and shipped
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
              onClick={() => setActiveFilter(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 text-dark-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          key={activeFilter}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                layout
                whileHover={{ ...premiumHoverCard, scale: 1.02 }}
                transition={premiumHoverTransition}
                className={`group relative glass overflow-hidden rounded-2xl border border-white/5 hover:border-primary-500/30 shadow-lg hover:shadow-2xl hover:shadow-primary-500/15 transition-all duration-300 ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute -inset-px bg-gradient-to-r from-primary-500/0 via-primary-500/10 to-primary-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ pointerEvents: 'none' }}
                />
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-20">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="px-3 py-1.5 text-xs font-semibold bg-primary-500/90 text-white rounded-full shadow-lg shadow-primary-500/30"
                    >
                      Featured
                    </motion.span>
                  </div>
                )}

                {/* Project Image Placeholder with zoom effect */}
                <motion.div className="relative h-48 bg-gradient-to-br from-dark-800 to-dark-900 overflow-hidden" whileHover="hover" initial="rest" variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }} transition={{ duration: 0.4, ease: SMOOTH_EASE }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/15 via-accent-purple/10 to-accent-cyan/5 group-hover:from-primary-500/25 group-hover:via-accent-purple/15 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={[{ y: 0 }, { y: -8 }, { y: 0 }]}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="text-primary-400/60"
                    >
                      <Laptop className="w-16 h-16 opacity-40" />
                    </motion.div>
                  </div>
                  {/* Enhanced hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-primary-500/80 via-primary-500/30 to-transparent flex items-center justify-center gap-5 backdrop-blur-sm"
                  >
                    {project.demo_url && (
                      <motion.a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-4 bg-white/95 rounded-full text-primary-600 hover:bg-white transition-all shadow-lg backdrop-blur"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    )}
                    {project.github_url && (
                      <motion.a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-4 bg-white/95 rounded-full text-dark-950 hover:bg-white transition-all shadow-lg backdrop-blur"
                      >
                        <GitBranch className="w-5 h-5" />
                      </motion.a>
                    )}
                  </motion.div>
                </motion.div>

                {/* Project Content - enhanced typography */}
                <div className="p-7 relative z-10">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-dark-400 text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies - improved styling */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 4).map((tech, index) => (
                      <motion.span
                        key={index}
                        whileHover={{ scale: 1.08, y: -2 }}
                        transition={{ duration: 0.2 }}
                        className="px-2.5 py-1 text-xs font-medium bg-white/5 text-dark-300 rounded-md border border-white/10 hover:border-primary-500/30 hover:bg-primary-500/10 transition-all duration-200 cursor-default"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies?.length > 4 && (
                      <span className="px-2 py-1 text-xs text-dark-500">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...sectionHeaderTransition(), delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <span>View All on GitHub</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
