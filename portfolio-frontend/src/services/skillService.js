import api from './api'

/**
 * Skill Service
 * Handles all skill-related API calls
 */
const skillService = {
  /**
   * Get all skills
   * @param {Object} filters - Optional filters (category)
   * @returns {Promise<Array>} - Array of skills
   */
  getSkills: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.category) params.append('category', filters.category)

    const response = await api.get(`/skills?${params.toString()}`)
    return response.data.data
  },

  /**
   * Get a single skill by ID
   * @param {number} id - Skill ID
   * @returns {Promise<Object>} - Skill object
   */
  getSkill: async (id) => {
    const response = await api.get(`/skills/${id}`)
    return response.data.data
  },

  /**
   * Create a new skill (admin only)
   * @param {Object} skillData - Skill data
   * @returns {Promise<Object>} - Created skill
   */
  createSkill: async (skillData) => {
    const response = await api.post('/skills', skillData)
    return response.data.data
  },

  /**
   * Update an existing skill (admin only)
   * @param {number} id - Skill ID
   * @param {Object} skillData - Updated skill data
   * @returns {Promise<Object>} - Updated skill
   */
  updateSkill: async (id, skillData) => {
    const response = await api.put(`/skills/${id}`, skillData)
    return response.data.data
  },

  /**
   * Delete a skill (admin only)
   * @param {number} id - Skill ID
   * @returns {Promise<boolean>} - Success status
   */
  deleteSkill: async (id) => {
    const response = await api.delete(`/skills/${id}`)
    return response.data.success
  },
}

export default skillService
