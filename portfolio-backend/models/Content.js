import { query } from '../config/database.js'

/**
 * Content Model
 * Handles all database operations for editable profile content
 */
class Content {
  /**
   * Get content by key
   * @param {string} key - Content key (e.g., 'about_intro', 'hero_tagline')
   * @returns {Promise<Object|null>} - Content object or null
   */
  static async findByKey(key) {
    const text = 'SELECT * FROM content WHERE key = $1'
    const result = await query(text, [key])
    return result.rows[0] || null
  }

  /**
   * Get all content
   * @returns {Promise<Array>} - Array of all content entries
   */
  static async findAll() {
    const text = 'SELECT * FROM content ORDER BY section, key'
    const result = await query(text, [])
    return result.rows
  }

  /**
   * Get content by section
   * @param {string} section - Section name (hero, about, etc.)
   * @returns {Promise<Array>} - Array of content entries for section
   */
  static async findBySection(section) {
    const text = 'SELECT * FROM content WHERE section = $1 ORDER BY key'
    const result = await query(text, [section])
    return result.rows
  }

  /**
   * Create or update content
   * @param {Object} data - Content data { key, section, value, label, description }
   * @returns {Promise<Object>} - Created/updated content
   */
  static async upsert(data) {
    const { key, section, value, label, description } = data

    const text = `
      INSERT INTO content (key, section, value, label, description)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (key) DO UPDATE SET
        section = $2,
        value = $3,
        label = $4,
        description = $5,
        updated_at = NOW()
      RETURNING *
    `

    const result = await query(text, [
      key,
      section,
      value,
      label || key,
      description || '',
    ])

    return result.rows[0]
  }

  /**
   * Update content by key
   * @param {string} key - Content key
   * @param {string} value - New value
   * @returns {Promise<Object|null>} - Updated content or null
   */
  static async updateByKey(key, value) {
    const text = `
      UPDATE content
      SET value = $1, updated_at = NOW()
      WHERE key = $2
      RETURNING *
    `

    const result = await query(text, [value, key])
    return result.rows[0] || null
  }

  /**
   * Delete content by key
   * @param {string} key - Content key
   * @returns {Promise<boolean>} - True if deleted
   */
  static async deleteByKey(key) {
    const text = 'DELETE FROM content WHERE key = $1 RETURNING id'
    const result = await query(text, [key])
    return result.rowCount > 0
  }
}

export default Content
