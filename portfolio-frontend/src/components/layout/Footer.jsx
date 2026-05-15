import { motion } from 'framer-motion'
import { Camera, GitBranch, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'
import { scrollToHash } from '../../utils/scroll'
import { PROFILE } from '../../data/profile'

/**
 * Footer Component
 * Site footer with social links and copyright
 */
const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'GitHub', href: PROFILE.github, Icon: GitBranch },
    { name: 'LinkedIn', href: PROFILE.linkedin, Icon: Briefcase },
    { name: 'Instagram', href: PROFILE.instagram, Icon: Camera },
  ]

  const handleQuickLink = (e, hash) => {
    e.preventDefault()
    scrollToHash(hash)
  }

  return (
    <footer className="relative border-t border-white/5 bg-dark-950/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <span className="text-white font-bold text-lg">&lt;/&gt;</span>
              </div>
              <span className="font-bold text-xl">
                <span className="gradient-text">Nischay</span>
                <span className="text-white"> Kumar</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm max-w-xs">
              {PROFILE.title}. Building systems I can explain, debug, and improve over time.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {['About', 'Skills', 'Projects', 'Goals', 'Contact'].map((link) => {
                const hash =
                  link === 'Goals' ? '#goals' : `#${link.toLowerCase()}`
                return (
                  <a
                    key={link}
                    href={hash}
                    onClick={(e) => handleQuickLink(e, hash)}
                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-primary-500/20 border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-dark-400 hover:text-primary-400 transition-all duration-300"
                >
                  <social.Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-500 text-sm">
            © {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm">
            Built by {PROFILE.name} · React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
