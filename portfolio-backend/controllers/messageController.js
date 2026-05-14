import Message from '../models/Message.js'

/**
 * Message Controller
 * Handles all message-related API operations
 */

// Create a new message (public - contact form)
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required',
      })
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address',
      })
    }

    // Create message
    const newMessage = await Message.create({ name, email, subject, message })

    res.status(201).json({
      success: true,
      data: newMessage,
      message: 'Message sent successfully! I\'ll get back to you soon.',
    })
  } catch (error) {
    console.error('Error creating message:', error)
    res.status(500).json({ success: false, error: 'Failed to send message' })
  }
}

// Get all messages (admin only)
export const getMessages = async (req, res) => {
  try {
    const filters = {}

    if (req.query.read === 'true') filters.read = true
    if (req.query.read === 'false') filters.read = false
    if (req.query.limit) filters.limit = parseInt(req.query.limit)

    const messages = await Message.findAll(filters)
    res.json({ success: true, data: messages })
  } catch (error) {
    console.error('Error fetching messages:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch messages' })
  }
}

// Get single message (admin only)
export const getMessageById = async (req, res) => {
  try {
    const { id } = req.params
    const message = await Message.findById(id)

    if (!message) {
      return res.status(404).json({ success: false, error: 'Message not found' })
    }

    // Mark as read when viewed
    await Message.markAsRead(id)

    res.json({ success: true, data: message })
  } catch (error) {
    console.error('Error fetching message:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch message' })
  }
}

// Delete message (admin only)
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params
    const deleted = await Message.delete(id)

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Message not found' })
    }

    res.json({ success: true, message: 'Message deleted successfully' })
  } catch (error) {
    console.error('Error deleting message:', error)
    res.status(500).json({ success: false, error: 'Failed to delete message' })
  }
}

// Get unread count (admin only)
export const getUnreadCount = async (req, res) => {
  try {
    const count = await Message.getUnreadCount()
    res.json({ success: true, data: { count } })
  } catch (error) {
    console.error('Error getting unread count:', error)
    res.status(500).json({ success: false, error: 'Failed to get unread count' })
  }
}
