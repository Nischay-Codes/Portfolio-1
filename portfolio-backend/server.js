import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

// Import routes
import projectRoutes from './routes/projectRoutes.js'
import messageRoutes from './routes/messageRoutes.js'
import authRoutes from './routes/authRoutes.js'
import skillRoutes from './routes/skillRoutes.js'
import contentRoutes from './routes/contentRoutes.js'

// Import database initialization
import initDatabase from './config/initDb.js'

// Load environment variables
dotenv.config()

// Initialize Express app
const app = express()

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}))
app.use(express.json())

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Portfolio API is running',
    timestamp: new Date().toISOString()
  })
})

// API Routes
app.use('/api/projects', projectRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/skills', skillRoutes)
app.use('/api/content', contentRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// Start server
const PORT = process.env.PORT || 5000

// Initialize database and start server
const startServer = async () => {
  try {
    // Initialize database tables
    await initDatabase()
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📡 API available at http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
