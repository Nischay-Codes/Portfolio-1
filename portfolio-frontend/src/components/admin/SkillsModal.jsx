import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

/**
 * Skills Modal Component
 * Form for creating/editing skills with skill categories and properties
 */
const SkillsModal = ({ isOpen, onClose, skill, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    level: 50,
    category: 'tools',
    icon: '⚙️',
    color: 'from-slate-400 to-slate-600',
    display_order: 0,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Color presets for quick selection
  const colorPresets = [
    { label: 'Orange-Red', value: 'from-orange-400 to-red-500' },
    { label: 'Red-Rose', value: 'from-red-400 to-rose-600' },
    { label: 'Emerald-Green', value: 'from-emerald-400 to-green-600' },
    { label: 'Blue-Indigo', value: 'from-blue-400 to-indigo-600' },
    { label: 'Green-Emerald', value: 'from-green-400 to-emerald-600' },
    { label: 'Yellow-Amber', value: 'from-yellow-400 to-amber-500' },
    { label: 'Sky-Blue', value: 'from-sky-400 to-blue-500' },
    { label: 'Violet-Purple', value: 'from-violet-400 to-purple-600' },
  ]

  const categories = [
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'tools', label: 'Tools' },
  ]

  const skillIcons = ['☕', '◆', '🐍', '🐘', '💚', '⚡', '🔌', '🟨', '🌐', '🎨', '⚛️', '📦', '🐳', '🐧', '☁️']

  // Populate form if editing
  useEffect(() => {
    if (skill) {
      setFormData(skill)
    } else {
      setFormData({
        name: '',
        level: 50,
        category: 'tools',
        icon: '⚙️',
        color: 'from-slate-400 to-slate-600',
        display_order: 0,
      })
    }
    setError(null)
  }, [skill, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: name === 'level' || name === 'display_order' ? parseInt(value) : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      setError('Skill name is required')
      return
    }

    try {
      setLoading(true)
      setError(null)
      await onSave(formData)
      onClose()
    } catch (err) {
      setError(err.message || 'Failed to save skill')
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
        className="bg-dark-900 border border-white/10 rounded-lg max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-xl font-bold mb-6">
          {skill ? 'Edit Skill' : 'Add New Skill'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Skill Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Skill Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., React, Java, PostgreSQL"
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Level (Proficiency) */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Proficiency Level: {formData.level}%
            </label>
            <input
              type="range"
              name="level"
              min="0"
              max="100"
              value={formData.level}
              onChange={handleChange}
              className="w-full h-2 bg-dark-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
          </div>

          {/* Icon */}
          <div>
            <label className="block text-sm font-medium mb-2">Icon</label>
            <div className="flex flex-wrap gap-2">
              {skillIcons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`text-2xl p-2 rounded ${
                    formData.icon === icon
                      ? 'bg-primary-500 scale-125'
                      : 'bg-white/5 hover:bg-white/10'
                  } transition-all`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium mb-2">Color Gradient</label>
            <select
              name="color"
              value={formData.color}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 mb-3"
            >
              {colorPresets.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
            <div className={`h-12 rounded-lg bg-gradient-to-r ${formData.color}`} />
          </div>

          {/* Display Order */}
          <div>
            <label className="block text-sm font-medium mb-2">Display Order</label>
            <input
              type="number"
              name="display_order"
              value={formData.display_order}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-dark-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
            >
              {loading ? 'Saving...' : 'Save Skill'}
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

export default SkillsModal
