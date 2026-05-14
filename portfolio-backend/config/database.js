import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

/**
 * PostgreSQL Connection Pool
 * Uses environment variables for configuration
 */

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,

  ssl: {
    require: true,
    rejectUnauthorized: false,
  },

max: 20,
idleTimeoutMillis: 30000,
connectionTimeoutMillis: 15000,
})


// Log successful connection
pool.on('connect', () => {
  console.log('✅ PostgreSQL connected successfully')
})

// Log errors
pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err)
  process.exit(-1)
})

/**
 * Execute a query on the database
 * @param {string} text - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise} - Query result
 */
export const query = async (text, params) => {
  const start = Date.now()
  const result = await pool.query(text, params)
  const duration = Date.now() - start
  console.log('📊 Executed query', { text: text.substring(0, 50), duration, rows: result.rowCount })
  return result
}

/**
 * Get a client from the pool for transactions
 * @returns {Promise} - Pool client
 */
export const getClient = async () => {
  const client = await pool.connect()
  return client
}

export default pool
