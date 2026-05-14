import express from 'express'
import {
  createMessage,
  getMessages,
  getMessageById,
  deleteMessage,
  getUnreadCount,
} from '../controllers/messageController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = express.Router()

/**
 * Message Routes
 * Public routes: POST (contact form)
 * Protected routes: GET, DELETE (admin only)
 */

// Public routes
router.post('/', createMessage)

// Protected routes (admin only)
router.get('/', protect, authorize('admin'), getMessages)
router.get('/unread-count', protect, authorize('admin'), getUnreadCount)
router.get('/:id', protect, authorize('admin'), getMessageById)
router.delete('/:id', protect, authorize('admin'), deleteMessage)

export default router
