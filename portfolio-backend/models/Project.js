import { query } from '../config/database.js'

/**
 * Project Model
 * Handles all database operations for projects
 */
class Project {
  /**
   * Get all projects
   * @param {Object} filters - Optional filters (featured, status)
   * @returns {Promise<Array>} - Array of projects
   */
  static async findAll(filters = {}) {
    let text = 'SELECT * FROM projects'
    const params = []
    const conditions = []

    if (filters.featured !== undefined) {
      conditions.push(`featured = $${params.length + 1}`)
      params.push(filters.featured)
    }

    if (filters.status) {
      conditions.push(`status = $${params.length + 1}`)
      params.push(filters.status)
    }

    if (conditions.length > 0) {
      text += ' WHERE ' + conditions.join(' AND ')
    }

    text += ' ORDER BY created_at DESC'

    const result = await query(text, params)
    return result.rows
  }

  /**
   * Get a single project by ID
   * @param {number} id - Project ID
   * @returns {Promise<Object|null>} - Project object or null
   */
  static async findById(id) {
    const text = 'SELECT * FROM projects WHERE id = $1'
    const result = await query(text, [id])
    return result.rows[0] || null
  }

  /**
   * Create a new project
   * @param {Object} data - Project data
   * @returns {Promise<Object>} - Created project
   */
  static async create(data) {
    const {
      title,
      description,
      long_description,
      image_url,
      demo_url,
      github_url,
      technologies,
      category,
      featured,
      status,
    } = data

    const text = `
      INSERT INTO projects (
        title, description, long_description, image_url, demo_url, 
        github_url, technologies, category, featured, status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `

    const result = await query(text, [
      title,
      description,
      long_description || '',
      image_url || '',
      demo_url || '',
      github_url || '',
      technologies || [],
      category || 'web',
      featured || false,
      status || 'published',
    ])

    return result.rows[0]
  }

  /**
   * Update an existing project
   * @param {number} id - Project ID
   * @param {Object} data - Updated project data
   * @returns {Promise<Object|null>} - Updated project or null
   */
  static async update(id, data) {
    const fields = []
    const params = [id]
    let paramCount = 1

    const allowedFields = [
      'title', 'description', 'long_description', 'image_url',
      'demo_url', 'github_url', 'technologies', 'category',
      'featured', 'status'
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

    fields.push('updated_at = NOW()')

    const text = `
      UPDATE projects 
      SET ${fields.join(', ')}
      WHERE id = $1
      RETURNING *
    `

    const result = await query(text, params)
    return result.rows[0] || null
  }

  /**
   * Delete a project
   * @param {number} id - Project ID
   * @returns {Promise<boolean>} - True if deleted
   */
  static async delete(id) {
    const text = 'DELETE FROM projects WHERE id = $1 RETURNING id'
    const result = await query(text, [id])
    return result.rowCount > 0
  }
}

export default Project
