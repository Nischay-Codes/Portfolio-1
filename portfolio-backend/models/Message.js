import { query } from '../config/database.js'

/**
 * Message Model
 * Handles all database operations for contact messages
 */
class Message {
  /**
   * Get all messages (admin only)
   * @param {Object} filters - Optional filters (read, limit)
   * @returns {Promise<Array>} - Array of messages
   */
  static async findAll(filters = {}) {
    let text = 'SELECT * FROM messages'
    const params = []
    const conditions = []

    if (filters.read !== undefined) {
      conditions.push(`read = $${params.length + 1}`)
      params.push(filters.read)
    }

    if (conditions.length > 0) {
      text += ' WHERE ' + conditions.join(' AND ')
    }

    text += ' ORDER BY created_at DESC'

    if (filters.limit) {
      text += ` LIMIT $${params.length + 1}`
      params.push(filters.limit)
    }

    const result = await query(text, params)
    return result.rows
  }

  /**
   * Get a single message by ID
   * @param {number} id - Message ID
   * @returns {Promise<Object|null>} - Message object or null
   */
  static async findById(id) {
    const text = 'SELECT * FROM messages WHERE id = $1'
    const result = await query(text, [id])
    return result.rows[0] || null
  }

  /**
   * Create a new message
   * @param {Object} data - Message data
   * @returns {Promise<Object>} - Created message
   */
  static async create(data) {
    const { name, email, subject, message } = data

    const text = `
      INSERT INTO messages (name, email, subject, message)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `

    const result = await query(text, [name, email, subject || '', message])
    return result.rows[0]
  }

  /**
   * Mark message as read
   * @param {number} id - Message ID
   * @returns {Promise<Object|null>} - Updated message or null
   */
  static async markAsRead(id) {
    const text = `
      UPDATE messages 
      SET read = true
      WHERE id = $1
      RETURNING *
    `

    const result = await query(text, [id])
    return result.rows[0] || null
  }

  /**
   * Delete a message
   * @param {number} id - Message ID
   * @returns {Promise<boolean>} - True if deleted
   */
  static async delete(id) {
    const text = 'DELETE FROM messages WHERE id = $1 RETURNING id'
    const result = await query(text, [id])
    return result.rowCount > 0
  }

  /**
   * Get unread count
   * @returns {Promise<number>} - Number of unread messages
   */
  static async getUnreadCount() {
    const text = 'SELECT COUNT(*) FROM messages WHERE read = false'
    const result = await query(text)
    return parseInt(result.rows[0].count)
  }
}

export default Message
