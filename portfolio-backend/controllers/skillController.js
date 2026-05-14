import Skill from '../models/Skill.js'

/**
 * Skill Controller
 * Handles all skill-related API operations
 */

// Get all skills
export const getSkills = async (req, res) => {
  try {
    const filters = {}

    // Apply filters from query params
    if (req.query.category) {
      filters.category = req.query.category
    }

    const skills = await Skill.findAll(filters)
    res.json({ success: true, data: skills })
  } catch (error) {
    console.error('Error fetching skills:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch skills' })
  }
}

// Get single skill by ID
export const getSkillById = async (req, res) => {
  try {
    const { id } = req.params
    const skill = await Skill.findById(id)

    if (!skill) {
      return res.status(404).json({ success: false, error: 'Skill not found' })
    }

    res.json({ success: true, data: skill })
  } catch (error) {
    console.error('Error fetching skill:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch skill' })
  }
}

// Create new skill (admin only)
export const createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body)
    res.status(201).json({ success: true, data: skill })
  } catch (error) {
    console.error('Error creating skill:', error)
    res.status(500).json({ success: false, error: 'Failed to create skill' })
  }
}

// Update skill (admin only)
export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params
    const skill = await Skill.update(id, req.body)

    if (!skill) {
      return res.status(404).json({ success: false, error: 'Skill not found' })
    }

    res.json({ success: true, data: skill })
  } catch (error) {
    console.error('Error updating skill:', error)
    res.status(500).json({ success: false, error: 'Failed to update skill' })
  }
}

// Delete skill (admin only)
export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params
    const deleted = await Skill.delete(id)

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Skill not found' })
    }

    res.json({ success: true, message: 'Skill deleted successfully' })
  } catch (error) {
    console.error('Error deleting skill:', error)
    res.status(500).json({ success: false, error: 'Failed to delete skill' })
  }
}
