import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PROFILE } from '../../data/profile'
import { SECTION_INVIEW, sectionHeaderTransition, staggerContainer, staggerItem } from '../../utils/sectionMotion'

/**
 * Future goals + honest milestones (no fabricated internships).
 */
const GoalsAchievements = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  return (
    <section
      id="goals"
      ref={sectionRef}
      className="section min-h-screen relative overflow-hidden"
    >
      {/* Subtle depth layering */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-b from-primary-500/4 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-0 w-2/3 h-80 bg-gradient-to-t from-accent-purple/3 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={sectionHeaderTransition()}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 block">
            Direction
          </span>
          <h2 className="section-title">
            <span className="text-white">Goals & </span>
            <span className="gradient-text">milestones</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Where I’m headed—and what I’ve actually shipped so far.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12, 0.06)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16"
        >
          {PROFILE.goals.map((goal) => (
            <motion.div
              key={goal.title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="glass p-6 text-left card-hover"
            >
              <h3 className="text-lg font-semibold text-white mb-2">{goal.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{goal.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <div id="achievements" className="scroll-mt-[var(--nav-height)]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...sectionHeaderTransition(), delay: 0.15 }}
            className="text-center mb-10"
          >
            <span className="text-primary-400 text-sm font-medium tracking-wider uppercase mb-2 block">
              So far
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Shipped <span className="gradient-text">& Built</span>
            </h3>
            <p className="section-subtitle mx-auto mt-2">
              Complete systems I've shipped—here's what I can actually explain.
            </p>
          </motion.div>

          <motion.ul
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="max-w-3xl mx-auto space-y-4"
          >
            {PROFILE.achievements.map((line, i) => (
              <motion.li
                key={i}
                variants={staggerItem}
                className="glass px-5 py-4 flex gap-3 items-start text-left"
              >
                <span className="mt-0.5 text-primary-400" aria-hidden>
                  ✓
                </span>
                <span className="text-dark-300 text-sm leading-relaxed">{line}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

export default GoalsAchievements
