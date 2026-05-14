import { createContext, useContext, useState, useEffect } from 'react'
import authService from '../services/authService'

/**
 * Auth Context
 * Manages authentication state across the application
 */

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = authService.getStoredToken()
      const storedUser = authService.getStoredUser()

      if (token && storedUser) {
        setUser(storedUser)
        setIsAuthenticated(true)

        // Verify token with backend
        try {
          const currentUser = await authService.getCurrentUser()
          setUser(currentUser)
          localStorage.setItem('user', JSON.stringify(currentUser))
        } catch (error) {
          // Token invalid, clear session
          console.error('Token validation failed:', error)
          authService.logout()
          setUser(null)
          setIsAuthenticated(false)
        }
      }

      setLoading(false)
    }

    initAuth()
  }, [])

  // Login function
  const login = async (email, password) => {
    const { user, token } = await authService.login(email, password)
    setUser(user)
    setIsAuthenticated(true)
    return { user, token }
  }

  // Logout function
  const logout = () => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
  }

  // Register function
  const register = async (userData) => {
    const { user, token } = await authService.register(userData)
    setUser(user)
    setIsAuthenticated(true)
    return { user, token }
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    register,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
