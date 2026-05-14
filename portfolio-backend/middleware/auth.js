import jwt from 'jsonwebtoken'
import User from '../models/User.js'

/**
 * Authentication Middleware
 * Protects routes by verifying JWT tokens
 */

// Protect routes - require valid token
export const protect = async (req, res, next) => {
  try {
    let token

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1]
    }

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this route',
      })
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'default_secret_change_in_production'
    )

    // Get user from token
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'User not found',
      })
    }

    // Add user ID to request object
    req.userId = user.id
    req.userRole = user.role

    next()
  } catch (error) {
    console.error('Auth middleware error:', error)

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Invalid token',
      })
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired',
      })
    }

    res.status(500).json({
      success: false,
      error: 'Failed to authenticate',
    })
  }
}

// Optional auth - attach user if token present, but don't require it
export const optionalAuth = async (req, res, next) => {
  try {
    let token

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (token) {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'default_secret_change_in_production'
      )

      const user = await User.findById(decoded.id)
      if (user) {
        req.userId = user.id
        req.userRole = user.role
      }
    }

    next()
  } catch (error) {
    // Continue without user if token is invalid
    next()
  }
}

// Role-based authorization
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to perform this action',
      })
    }
    next()
  }
}
