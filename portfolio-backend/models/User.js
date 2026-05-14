import { query } from '../config/database.js'
import bcrypt from 'bcryptjs'

/**
 * User Model
 * Handles all database operations for users
 */
class User {
  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise<Object|null>} - User object or null
   */
  static async findByEmail(email) {
    const text = 'SELECT * FROM users WHERE email = $1'
    const result = await query(text, [email])
    return result.rows[0] || null
  }

  /**
   * Find user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object|null>} - User object or null
   */
  static async findById(id) {
    const text = 'SELECT id, email, name, role, created_at FROM users WHERE id = $1'
    const result = await query(text, [id])
    return result.rows[0] || null
  }

  /**
   * Create a new user
   * @param {Object} data - User data { email, password, name }
   * @returns {Promise<Object>} - Created user (without password)
   */
  static async create(data) {
    const { email, password, name } = data

    // Hash password
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const text = `
      INSERT INTO users (email, password, name)
      VALUES ($1, $2, $3)
      RETURNING id, email, name, role, created_at
    `

    const result = await query(text, [email, hashedPassword, name])
    return result.rows[0]
  }

  /**
   * Verify password
   * @param {string} plainPassword - Plain text password
   * @param {string} hashedPassword - Hashed password from database
   * @returns {Promise<boolean>} - True if password matches
   */
  static async verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword)
  }

  /**
   * Update user
   * @param {number} id - User ID
   * @param {Object} data - Updated data
   * @returns {Promise<Object|null>} - Updated user or null
   */
  static async update(id, data) {
    const fields = []
    const params = [id]
    let paramCount = 1

    const allowedFields = ['name', 'email']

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
      UPDATE users 
      SET ${fields.join(', ')}
      WHERE id = $1
      RETURNING id, email, name, role, created_at
    `

    const result = await query(text, params)
    return result.rows[0] || null
  }

  /**
   * Update password
   * @param {number} id - User ID
   * @param {string} newPassword - New password
   * @returns {Promise<boolean>} - True if updated
   */
  static async updatePassword(id, newPassword) {
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds)

    const text = 'UPDATE users SET password = $1 WHERE id = $2'
    const result = await query(text, [hashedPassword, id])
    return result.rowCount > 0
  }
}

export default User
