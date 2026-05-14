import { motion } from 'framer-motion'

// Section Components
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Projects from '../components/sections/Projects'
import Journey from '../components/sections/Journey'
import GoalsAchievements from '../components/sections/GoalsAchievements'
import Contact from '../components/sections/Contact'

/**
 * Home Page
 * Main portfolio landing page with all sections
 * Sections will be built incrementally
 */
const Home = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <Projects />

      {/* Journey Section */}
      <Journey />

      {/* Goals & achievements */}
      <GoalsAchievements />

      {/* Contact Section */}
      <Contact />
    </div>
  )
}

export default Home
