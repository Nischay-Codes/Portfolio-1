import { query } from '../config/database.js'

/**
 * Skill Model
 * Handles all database operations for skills
 */
class Skill {
  /**
   * Get all skills
   * @param {Object} filters - Optional filters (category)
   * @returns {Promise<Array>} - Array of skills
   */
  static async findAll(filters = {}) {
    let text = 'SELECT * FROM skills'
    const params = []
    const conditions = []

    if (filters.category) {
      conditions.push(`category = $${params.length + 1}`)
      params.push(filters.category)
    }

    if (conditions.length > 0) {
      text += ' WHERE ' + conditions.join(' AND ')
    }

    text += ' ORDER BY display_order ASC, name ASC'

    const result = await query(text, params)
    return result.rows
  }

  /**
   * Get a single skill by ID
   * @param {number} id - Skill ID
   * @returns {Promise<Object|null>} - Skill object or null
   */
  static async findById(id) {
    const text = 'SELECT * FROM skills WHERE id = $1'
    const result = await query(text, [id])
    return result.rows[0] || null
  }

  /**
   * Create a new skill
   * @param {Object} data - Skill data
   * @returns {Promise<Object>} - Created skill
   */
  static async create(data) {
    const {
      name,
      level,
      category,
      icon,
      color,
      display_order,
    } = data

    const text = `
      INSERT INTO skills (
        name, level, category, icon, color, display_order
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `

    const result = await query(text, [
      name,
      level || 0,
      category || 'tools',
      icon || '⚙️',
      color || 'from-slate-400 to-slate-600',
      display_order || 0,
    ])

    return result.rows[0]
  }

  /**
   * Update an existing skill
   * @param {number} id - Skill ID
   * @param {Object} data - Updated skill data
   * @returns {Promise<Object|null>} - Updated skill or null
   */
  static async update(id, data) {
    const fields = []
    const params = [id]
    let paramCount = 1

    const allowedFields = [
      'name', 'level', 'category', 'icon', 'color', 'display_order'
    ]

    for (const [key, value] of Object.entries(data)) {
      if (allowedFields.includes(key)) {
        paramCount++
        fields.push(`${key} = $${paramCount}`)
        params.push(value)
      }
    }

    if (fields.length === 0) {
      return this.findById(id)
    }

    const text = `
      UPDATE skills 
      SET ${fields.join(', ')}
      WHERE id = $1
      RETURNING *
    `

    const result = await query(text, params)
    return result.rows[0] || null
  }

  /**
   * Delete a skill
   * @param {number} id - Skill ID
   * @returns {Promise<boolean>} - True if deleted
   */
  static async delete(id) {
    const text = 'DELETE FROM skills WHERE id = $1 RETURNING id'
    const result = await query(text, [id])
    return result.rowCount > 0
  }
}

export default Skill
