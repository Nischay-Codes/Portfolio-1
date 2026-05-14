import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Context
import { AuthProvider } from './context/AuthContext'

// Layout
import Layout from './components/layout/Layout'

// Components
import ProtectedRoute from './components/common/ProtectedRoute'
import PageTransition from './components/common/PageTransition'

// Pages
import Home from './pages/Home'
import Admin from './pages/Admin'
import Login from './pages/Login'

import { PRIVATE_ADMIN_PATH } from './constants/routes'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public routes */}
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

        {/* Auth routes */}
        <Route
          path="/login"
          element={
            <PageTransition>
              <Login />
            </PageTransition>
          }
        />

        {/* Admin routes (protected) */}
        <Route
          path={PRIVATE_ADMIN_PATH}
          element={
            <PageTransition>
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App
