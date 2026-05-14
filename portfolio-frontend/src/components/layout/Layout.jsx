import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Main Layout Component
 * Wraps all pages with consistent navbar, footer, and smooth animations
 * 
 * @param {Object} children - Page content to render
 */
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-dark-950 relative overflow-hidden">
      {/* Animated background gradient orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-accent-purple/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-accent-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main content (route-level transitions live in PageTransition) */}
      <main className="relative z-10">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Layout
