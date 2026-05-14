import express from 'express'
import {
  register,
  login,
  getCurrentUser,
  logout,
} from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

/**
 * Auth Routes
 * Public routes: login, register
 * Protected routes: get current user, logout
 */

// Public routes
router.post('/register', register) // Can be disabled after creating first admin
router.post('/login', login)

// Protected routes
router.get('/me', protect, getCurrentUser)
router.post('/logout', protect, logout)

export default router
