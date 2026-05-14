import api from './api'

/**
 * Auth Service
 * Handles all authentication-related API calls
 */
const authService = {
  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} - { user, token }
   */
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    const { user, token } = response.data.data

    // Store token in localStorage
    if (token) {
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    }

    return { user, token }
  },

  /**
   * Register new user
   * @param {Object} userData - { name, email, password }
   * @returns {Promise<Object>} - { user, token }
   */
  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    const { user, token } = response.data.data

    // Store token in localStorage
    if (token) {
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    }

    return { user, token }
  },

  /**
   * Get current user
   * @returns {Promise<Object>} - User object
   */
  getCurrentUser: async () => {
    const response = await api.get('/auth/me')
    return response.data.data
  },

  /**
   * Logout user
   * @returns {void}
   */
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    return !!token
  },

  /**
   * Get stored user
   * @returns {Object|null}
   */
  getStoredUser: () => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  /**
   * Get stored token
   * @returns {string|null}
   */
  getStoredToken: () => {
    return localStorage.getItem('token')
  },
}

export default authService
