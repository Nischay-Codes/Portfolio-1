import api from './api'

/**
 * Content Service
 * Handles all content-related API calls for editable profile sections
 */
const contentService = {
  /**
   * Get all content
   * @returns {Promise<Array>} - Array of all content entries
   */
  getAllContent: async () => {
    const response = await api.get('/content')
    return response.data.data
  },

  /**
   * Get content by section
   * @param {string} section - Section name (hero, about, etc.)
   * @returns {Promise<Array>} - Array of content entries for section
   */
  getContentBySection: async (section) => {
    const response = await api.get(`/content/section/${section}`)
    return response.data.data
  },

  /**
   * Get content by key
   * @param {string} key - Content key
   * @returns {Promise<Object>} - Content object
   */
  getContentByKey: async (key) => {
    const response = await api.get(`/content/key/${key}`)
    return response.data.data
  },

  /**
   * Create or update content (admin only)
   * @param {Object} contentData - Content data { key, section, value, label, description }
   * @returns {Promise<Object>} - Created/updated content
   */
  upsertContent: async (contentData) => {
    const response = await api.post('/content', contentData)
    return response.data.data
  },

  /**
   * Update content by key (admin only)
   * @param {string} key - Content key
   * @param {string} value - New value
   * @returns {Promise<Object>} - Updated content
   */
  updateContentByKey: async (key, value) => {
    const response = await api.put(`/content/key/${key}`, { value })
    return response.data.data
  },

  /**
   * Delete content by key (admin only)
   * @param {string} key - Content key
   * @returns {Promise<boolean>} - Success status
   */
  deleteContentByKey: async (key) => {
    const response = await api.delete(`/content/key/${key}`)
    return response.data.success
  },
}

export default contentService
