import api from './api'

/**
 * Project Service
 * Handles all project-related API calls
 */
const projectService = {
  /**
   * Get all projects
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} - Array of projects
   */
  getProjects: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.featured) params.append('featured', 'true')
    if (filters.status) params.append('status', filters.status)

    const response = await api.get(`/projects?${params.toString()}`)
    return response.data.data
  },

  /**
   * Get a single project by ID
   * @param {number} id - Project ID
   * @returns {Promise<Object>} - Project object
   */
  getProject: async (id) => {
    const response = await api.get(`/projects/${id}`)
    return response.data.data
  },

  /**
   * Create a new project (admin only)
   * @param {Object} projectData - Project data
   * @returns {Promise<Object>} - Created project
   */
  createProject: async (projectData) => {
    const response = await api.post('/projects', projectData)
    return response.data.data
  },

  /**
   * Update an existing project (admin only)
   * @param {number} id - Project ID
   * @param {Object} projectData - Updated project data
   * @returns {Promise<Object>} - Updated project
   */
  updateProject: async (id, projectData) => {
    const response = await api.put(`/projects/${id}`, projectData)
    return response.data.data
  },

  /**
   * Delete a project (admin only)
   * @param {number} id - Project ID
   * @returns {Promise<boolean>} - Success status
   */
  deleteProject: async (id) => {
    const response = await api.delete(`/projects/${id}`)
    return response.data.success
  },
}

export default projectService
