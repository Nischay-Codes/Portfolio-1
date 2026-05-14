import api from './api'

/**
 * Message Service
 * Handles all message/contact-related API calls
 */
const messageService = {
  /**
   * Send a contact message
   * @param {Object} messageData - { name, email, subject, message }
   * @returns {Promise<Object>} - Created message
   */
  sendMessage: async (messageData) => {
    const response = await api.post('/messages', messageData)
    return response.data
  },

  /**
   * Get all messages (admin only)
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} - Array of messages
   */
  getMessages: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.read !== undefined) params.append('read', filters.read)
    if (filters.limit) params.append('limit', filters.limit)

    const response = await api.get(`/messages?${params.toString()}`)
    return response.data.data
  },

  /**
   * Get a single message (admin only)
   * @param {number} id - Message ID
   * @returns {Promise<Object>} - Message object
   */
  getMessage: async (id) => {
    const response = await api.get(`/messages/${id}`)
    return response.data.data
  },

  /**
   * Delete a message (admin only)
   * @param {number} id - Message ID
   * @returns {Promise<boolean>} - Success status
   */
  deleteMessage: async (id) => {
    const response = await api.delete(`/messages/${id}`)
    return response.data.success
  },

  /**
   * Get unread message count (admin only)
   * @returns {Promise<number>} - Unread count
   */
  getUnreadCount: async () => {
    const response = await api.get('/messages/unread-count')
    return response.data.data.count
  },
}

export default messageService
