import express from 'express'
import {
  getSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
} from '../controllers/skillController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = express.Router()

/**
 * Skill Routes
 * Public routes: GET all, GET by ID
 * Protected routes: POST, PUT, DELETE (require admin auth)
 */

// Public routes
router.get('/', getSkills)
router.get('/:id', getSkillById)

// Protected routes (admin only)
router.post('/', protect, authorize('admin'), createSkill)
router.put('/:id', protect, authorize('admin'), updateSkill)
router.delete('/:id', protect, authorize('admin'), deleteSkill)

export default router
