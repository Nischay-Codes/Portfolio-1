import Content from '../models/Content.js'

/**
 * Content Controller
 * Handles all content-related API operations
 */

// Get all content
export const getAllContent = async (req, res) => {
  try {
    const content = await Content.findAll()
    res.json({ success: true, data: content })
  } catch (error) {
    console.error('Error fetching content:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch content' })
  }
}

// Get content by section
export const getContentBySection = async (req, res) => {
  try {
    const { section } = req.params
    const content = await Content.findBySection(section)
    res.json({ success: true, data: content })
  } catch (error) {
    console.error('Error fetching content by section:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch content' })
  }
}

// Get content by key
export const getContentByKey = async (req, res) => {
  try {
    const { key } = req.params
    const content = await Content.findByKey(key)

    if (!content) {
      return res.status(404).json({ success: false, error: 'Content not found' })
    }

    res.json({ success: true, data: content })
  } catch (error) {
    console.error('Error fetching content:', error)
    res.status(500).json({ success: false, error: 'Failed to fetch content' })
  }
}

// Create or update content (admin only)
export const upsertContent = async (req, res) => {
  try {
    const content = await Content.upsert(req.body)
    res.status(200).json({ success: true, data: content })
  } catch (error) {
    console.error('Error saving content:', error)
    res.status(500).json({ success: false, error: 'Failed to save content' })
  }
}

// Update content by key (admin only)
export const updateContentByKey = async (req, res) => {
  try {
    const { key } = req.params
    const { value } = req.body

    if (!value) {
      return res.status(400).json({ success: false, error: 'Value is required' })
    }

    const content = await Content.updateByKey(key, value)

    if (!content) {
      return res.status(404).json({ success: false, error: 'Content not found' })
    }

    res.json({ success: true, data: content })
  } catch (error) {
    console.error('Error updating content:', error)
    res.status(500).json({ success: false, error: 'Failed to update content' })
  }
}

// Delete content by key (admin only)
export const deleteContentByKey = async (req, res) => {
  try {
    const { key } = req.params
    const deleted = await Content.deleteByKey(key)

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Content not found' })
    }

    res.json({ success: true, message: 'Content deleted successfully' })
  } catch (error) {
    console.error('Error deleting content:', error)
    res.status(500).json({ success: false, error: 'Failed to delete content' })
  }
}
