import { useEffect, useRef } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Main Layout Component
 * Wraps all pages with consistent navbar, footer, and smooth animations
 * 
 * @param {Object} children - Page content to render
 */
const Layout = ({ children }) => {
  const containerRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const frame = useRef(null)

  useEffect(() => {
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [])

  const handlePointerMove = (e) => {
    const el = containerRef.current
    if (!el) return

    const { left, top, width, height } = el.getBoundingClientRect()
    pointer.current = {
      x: ((e.clientX - left) / width - 0.5) * 16,
      y: ((e.clientY - top) / height - 0.5) * 16,
    }

    if (!frame.current) {
      frame.current = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.style.setProperty('--pointer-x', `${pointer.current.x.toFixed(2)}px`)
          containerRef.current.style.setProperty('--pointer-y', `${pointer.current.y.toFixed(2)}px`)
        }
        frame.current = null
      })
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      style={{ '--pointer-x': '0px', '--pointer-y': '0px' }}
      className="min-h-screen bg-dark-950 relative overflow-hidden"
    >
      {/* Animated background gradient orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.06),transparent_40%)] opacity-90" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,25,0.9),rgba(2,6,23,0.82))]" />
        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.12),transparent_18%)] animate-[slowNoise_38s_linear_infinite]" />

        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl transform" style={{ transform: 'translate(calc(var(--pointer-x) * 0.1), calc(var(--pointer-y) * 0.1))' }} />
        <div className="absolute bottom-32 right-1/4 w-64 h-64 bg-accent-purple/12 rounded-full blur-3xl transform" style={{ transform: 'translate(calc(var(--pointer-x) * -0.08), calc(var(--pointer-y) * 0.08))' }} />
        <div className="absolute top-1/3 right-10 w-24 h-24 rounded-full border border-white/10 opacity-40 animate-[slowRotate_20s_linear_infinite]" />
        <div className="absolute bottom-24 left-12 w-20 h-20 rounded-[32px] border border-accent-cyan/12 opacity-40 animate-[slowRotateReverse_26s_linear_infinite]" />

        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-white/15"
            style={{
              width: `${2 + (idx % 3)}px`,
              height: `${2 + (idx % 3)}px`,
              top: `${10 + idx * 9}%`,
              left: `${5 + (idx * 12) % 80}%`,
              animation: `pulseStar ${10 + idx * 2}s ease-in-out ${idx * 0.9}s infinite`,
            }}
          />
        ))}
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
