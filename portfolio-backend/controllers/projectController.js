import Project from '../models/Project.js'

/**
 * Project Controller
 * Handles all project-related API operations
 */

// Get all projects (public)
export const getProjects = async (req, res) => {
  try {
    const filters = {}

    // Apply filters from query params
    if (req.query.featured === 'true') {
      filters.featured = true
    }
    if (req.query.status && req.query.status !== 'all') {
      filters.status = req.query.status
    }
    // If status is 'all', don't apply status filter (for admin)

    const projects = await Project.findAll(filters)
    res.json({ success: true, data: projects })
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch projects' })
  }
}

// Get single project by ID (public)
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params
    const project = await Project.findById(id)

    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' })
    }

    res.json({ success: true, data: project })
  } catch (error) {
    console.error('Error fetching project:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch project' })
  }
}

// Create new project (admin only)
export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body)
    res.status(201).json({ success: true, data: project })
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({ success: false, error: 'Failed to create project' })
  }
}

// Update project (admin only)
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params
    const project = await Project.update(id, req.body)

    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' })
    }

    res.json({ success: true, data: project })
  } catch (error) {
    console.error('Error updating project:', error)
    res.status(500).json({ success: false, error: 'Failed to update project' })
  }
}

// Delete project (admin only)
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params
    const deleted = await Project.delete(id)

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Project not found' })
    }

    res.json({ success: true, message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Error deleting project:', error)
    res.status(500).json({ success: false, error: 'Failed to delete project' })
  }
}
