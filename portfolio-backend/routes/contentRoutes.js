import express from 'express'
import {
  getAllContent,
  getContentBySection,
  getContentByKey,
  upsertContent,
  updateContentByKey,
  deleteContentByKey,
} from '../controllers/contentController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = express.Router()

/**
 * Content Routes
 * Public routes: GET all, GET by section, GET by key
 * Protected routes: POST, PUT, DELETE (require admin auth)
 */

// Public routes
router.get('/', getAllContent)
router.get('/section/:section', getContentBySection)
router.get('/key/:key', getContentByKey)

// Protected routes (admin only)
router.post('/', protect, authorize('admin'), upsertContent)
router.put('/key/:key', protect, authorize('admin'), updateContentByKey)
router.delete('/key/:key', protect, authorize('admin'), deleteContentByKey)

export default router
