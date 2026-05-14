import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import messageService from '../../services/messageService'
import { SECTION_EASE, SECTION_INVIEW, sectionHeaderTransition } from '../../utils/sectionMotion'
import { PROFILE } from '../../data/profile'

/**
 * Contact Section Component
 * Contact form with:
 * - Form validation
 * - Backend integration
 * - Success/error states
 * - Social links
 * - Animated entrance
 */
const Contact = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, SECTION_INVIEW)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  // Social links
  const socialLinks = [
    { name: 'GitHub', href: PROFILE.github, icon: 'GH' },
    { name: 'LinkedIn', href: PROFILE.linkedin, icon: 'LI' },
    { name: 'Instagram', href: PROFILE.instagram, icon: 'IG' },
  ]

  // Validation rules
  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const result = await messageService.sendMessage(formData)
      setSubmitStatus({ type: 'success', message: result.message })
      // Reset form on success
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error.response?.data?.error || 'Failed to send message. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section min-h-screen relative overflow-hidden"
    >
      {/* Subtle depth layering */}
      <div className="absolute inset-0 -z-5 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-accent-purple/4 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-2/3 h-96 bg-gradient-to-r from-primary-500/3 via-transparent to-transparent rounded-full blur-3xl" />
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
            Let's Connect
          </span>
          <h2 className="section-title">
            <span className="text-white">Get In </span>
            <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Have a project, question, or just want to chat about systems and code? Let's talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4">
                Let's talk about your project
              </h3>
              <p className="text-dark-400 leading-relaxed">
                If you want a thoughtful reply, LinkedIn is the fastest lane. The form below works too—
                I read every message; please include enough context so I can respond with something useful.
              </p>
            </motion.div>

            {/* Contact Details */}
            <motion.div variants={itemVariants} className="space-y-4">
              {[
                { icon: '📍', label: 'Location', value: PROFILE.location },
                { icon: '💼', label: 'Best on', value: 'LinkedIn (DMs open)' },
                { icon: '⚙️', label: 'GitHub', value: 'github.com/Nischay-Codes' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-dark-500 text-sm">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-sm font-medium text-dark-400 mb-4">
                Follow me on
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 
                             hover:border-primary-500/50 hover:bg-primary-500/10
                             flex items-center justify-center text-dark-400 hover:text-primary-400
                             transition-all duration-300"
                  >
                    <span className="font-bold text-sm">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...sectionHeaderTransition(0.55), delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 space-y-6">
              {/* Status Message */}
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                      : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                           focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                           outline-none transition-all duration-300 text-white
                           placeholder:text-dark-500 ${
                             errors.name ? 'border-red-500' : 'border-white/10'
                           }`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                           focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                           outline-none transition-all duration-300 text-white
                           placeholder:text-dark-500 ${
                             errors.email ? 'border-red-500' : 'border-white/10'
                           }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg 
                           focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                           outline-none transition-all duration-300 text-white
                           placeholder:text-dark-500"
                  placeholder="Project inquiry"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                           focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                           outline-none transition-all duration-300 text-white
                           placeholder:text-dark-500 resize-none ${
                             errors.message ? 'border-red-500' : 'border-white/10'
                           }`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
