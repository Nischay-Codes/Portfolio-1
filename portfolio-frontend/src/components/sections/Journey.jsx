import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition } from '../../utils/sectionMotion'
import { PROFILE } from '../../data/profile'

/**
 * Journey Section Component
 * Vertical timeline with:
 * - Animated milestones
 * - Scroll-triggered reveals
 * - Career/education timeline
 * - Interactive hover states
 */
const Journey = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  const milestones = PROFILE.journey

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: index % 2 === 0 ? -50 : 50,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: SECTION_EASE,
      },
    },
  }

  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: '100%',
      transition: {
        duration: 1.5,
        ease: SECTION_EASE,
      },
    },
  }

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section min-h-screen relative overflow-hidden"
    >
      {/* Subtle depth layering */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-accent-cyan/4 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-2/3 h-96 bg-gradient-to-l from-accent-purple/3 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header - improved spacing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={sectionHeaderTransition()}
          className="text-center mb-20"
        >
          <span className="text-primary-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 block">
            My Path
          </span>
          <h2 className="section-title">
            <span className="text-white">My </span>
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle mx-auto">
            From fundamentals to full-stack—what actually changed how I build.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-purple to-accent-cyan md:-translate-x-1/2"
          />

          {/* Timeline Items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-12"
          >
            {milestones.map((milestone, index) => (
              <motion.div
                key={`${milestone.year}-${milestone.title}-${index}`}
                custom={index}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 md:-translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.2, type: 'spring' }}
                    className={`w-4 h-4 rounded-full border-4 border-dark-950 ${
                      milestone.type === 'work'
                        ? 'bg-primary-500'
                        : milestone.type === 'education'
                        ? 'bg-accent-purple'
                        : 'bg-accent-cyan'
                    }`}
                  />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass p-6 group cursor-default"
                  >
                    {/* Year Badge */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{milestone.icon}</span>
                      <span className="px-3 py-1 text-sm font-bold bg-primary-500/20 text-primary-400 rounded-full">
                        {milestone.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                      {milestone.title}
                    </h3>

                    {/* Company */}
                    <p className="text-primary-400 text-sm mb-3">{milestone.company}</p>

                    {/* Description */}
                    <p className="text-dark-400 text-sm leading-relaxed">
                      {milestone.description}
                    </p>

                    {/* Type Badge */}
                    <div className="mt-4 flex justify-end">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          milestone.type === 'work'
                            ? 'bg-primary-500/10 text-primary-400'
                            : milestone.type === 'education'
                            ? 'bg-accent-purple/10 text-accent-purple'
                            : 'bg-accent-cyan/10 text-accent-cyan'
                        }`}
                      >
                        {milestone.type === 'work'
                          ? 'Work Experience'
                          : milestone.type === 'education'
                          ? 'Education'
                          : 'Milestone'}
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...sectionHeaderTransition(), delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-dark-400 max-w-2xl mx-auto">
            I'm still early in the long arc—more interested in compounding skills than overnight headlines. 
            If you're building something careful and ambitious, I'd love to compare notes.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Journey
