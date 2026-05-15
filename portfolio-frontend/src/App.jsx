import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Layout
import Layout from './components/layout/Layout'

// Components
import PageTransition from './components/common/PageTransition'

// Pages
import Home from './pages/Home'

function AnimatedRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route
          path="/"
          element={
            <PageTransition>
              <Layout>
                <Home />
              </Layout>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  )
}

export default App
