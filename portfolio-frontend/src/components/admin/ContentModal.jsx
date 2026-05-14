import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

/**
 * Content Modal Component
 * Form for editing profile, about, and hero content
 */
const ContentModal = ({ isOpen, onClose, contentItem, onSave }) => {
  const [formData, setFormData] = useState({
    key: '',
    section: 'hero',
    value: '',
    label: '',
    description: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const sections = [
    { value: 'hero', label: 'Hero Section' },
    { value: 'about', label: 'About Section' },
    { value: 'other', label: 'Other' },
  ]

  // Populate form if editing
  useEffect(() => {
    if (contentItem) {
      setFormData(contentItem)
    } else {
      setFormData({
        key: '',
        section: 'hero',
        value: '',
        label: '',
        description: '',
      })
    }
    setError(null)
  }, [contentItem, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.key.trim()) {
      setError('Key is required')
      return
    }
    if (!formData.value.trim()) {
      setError('Content value is required')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await onSave(formData)
      onClose()
    } catch (err) {
      setError(err.message || 'Failed to save content')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-dark-900 border border-white/10 rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-xl font-bold mb-6">
          {contentItem ? 'Edit Content' : 'Add Content'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Key */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Key <span className="text-dark-400">(e.g., hero_tagline)</span> *
            </label>
            <input
              type="text"
              name="key"
              value={formData.key}
              onChange={handleChange}
              placeholder="e.g., hero_tagline, about_intro"
              disabled={!!contentItem}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 disabled:opacity-50"
            />
            <p className="text-xs text-dark-400 mt-1">Unique identifier for this content</p>
          </div>

          {/* Section */}
          <div>
            <label className="block text-sm font-medium mb-2">Section *</label>
            <select
              name="section"
              value={formData.section}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            >
              {sections.map((sec) => (
                <option key={sec.value} value={sec.value}>
                  {sec.label}
                </option>
              ))}
            </select>
          </div>

          {/* Label */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Label <span className="text-dark-400">(Display name)</span>
            </label>
            <input
              type="text"
              name="label"
              value={formData.label}
              onChange={handleChange}
              placeholder="e.g., Hero Tagline"
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description <span className="text-dark-400">(Internal note)</span>
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional internal note about this content"
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Content Value */}
          <div>
            <label className="block text-sm font-medium mb-2">Content Value *</label>
            <textarea
              name="value"
              value={formData.value}
              onChange={handleChange}
              placeholder="Enter the content text..."
              rows={6}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 font-mono text-sm"
            />
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
            >
              {loading ? 'Saving...' : 'Save Content'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default ContentModal
