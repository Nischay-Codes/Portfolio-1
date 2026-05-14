import express from 'express'
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = express.Router()

/**
 * Project Routes
 * Public routes: GET all, GET by ID
 * Protected routes: POST, PUT, DELETE (require auth)
 */

// Public routes
router.get('/', getProjects)
router.get('/:id', getProjectById)

// Protected routes (admin only)
router.post('/', protect, authorize('admin'), createProject)
router.put('/:id', protect, authorize('admin'), updateProject)
router.delete('/:id', protect, authorize('admin'), deleteProject)

export default router
