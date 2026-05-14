import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Project Modal Component
 * Full-featured project editor with:
 * - Form validation
 * - Technology tag input
 * - Image URL preview
 * - Create/Edit modes
 */
const ProjectModal = ({ isOpen, onClose, project, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    long_description: '',
    image_url: '',
    demo_url: '',
    github_url: '',
    technologies: [],
    category: 'web',
    featured: false,
    status: 'published',
  })

  const [errors, setErrors] = useState({})
  const [techInput, setTechInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Populate form when editing existing project
  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        long_description: project.long_description || '',
        image_url: project.image_url || '',
        demo_url: project.demo_url || '',
        github_url: project.github_url || '',
        technologies: project.technologies || [],
        category: project.category || 'web',
        featured: project.featured || false,
        status: project.status || 'published',
      })
    } else {
      // Reset form for new project
      setFormData({
        title: '',
        description: '',
        long_description: '',
        image_url: '',
        demo_url: '',
        github_url: '',
        technologies: [],
        category: 'web',
        featured: false,
        status: 'published',
      })
    }
    setErrors({})
  }, [project, isOpen])

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Add technology tag
  const handleAddTech = (e) => {
    e.preventDefault()
    const tech = techInput.trim()
    if (tech && !formData.technologies.includes(tech)) {
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, tech],
      }))
    }
    setTechInput('')
  }

  // Remove technology tag
  const handleRemoveTech = (techToRemove) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((tech) => tech !== techToRemove),
    }))
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    if (formData.technologies.length === 0) {
      newErrors.technologies = 'At least one technology is required'
    }

    // Validate URLs if provided
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/

    if (formData.image_url && !urlPattern.test(formData.image_url)) {
      newErrors.image_url = 'Please enter a valid URL'
    }

    if (formData.demo_url && !urlPattern.test(formData.demo_url)) {
      newErrors.demo_url = 'Please enter a valid URL'
    }

    if (formData.github_url && !urlPattern.test(formData.github_url)) {
      newErrors.github_url = 'Please enter a valid URL'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      await onSave(formData)
      onClose()
    } catch (error) {
      console.error('Failed to save project:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Animation variants
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/10 bg-dark-900/90 backdrop-blur-lg">
              <h2 className="text-xl font-bold">
                {project ? 'Edit Project' : 'Create New Project'}
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Title <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                               focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                               outline-none transition-all text-white placeholder:text-dark-500 ${
                                 errors.title ? 'border-red-500' : 'border-white/10'
                               }`}
                      placeholder="My Awesome Project"
                    />
                    {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
                  </div>

                  {/* Short Description */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Short Description <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                               focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                               outline-none transition-all text-white placeholder:text-dark-500 ${
                                 errors.description ? 'border-red-500' : 'border-white/10'
                               }`}
                      placeholder="A brief description of your project"
                    />
                    {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
                  </div>

                  {/* Long Description */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Description
                    </label>
                    <textarea
                      name="long_description"
                      value={formData.long_description}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg 
                               focus:border-primary-500 focus:ring-1 focus:ring-primary-500 
                               outline-none transition-all text-white placeholder:text-dark-500 resize-none"
                      placeholder="Detailed description of the project, features, and your role..."
                    />
                  </div>

                  {/* Technologies */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Technologies <span className="text-red-400">*</span>
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={techInput}
                        onChange={(e) => setTechInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTech(e)}
                        className={`flex-1 px-4 py-2 bg-dark-800/50 border rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white placeholder:text-dark-500 ${
                                   errors.technologies ? 'border-red-500' : 'border-white/10'
                                 }`}
                        placeholder="Add technology (press Enter)"
                      />
                      <button
                        type="button"
                        onClick={handleAddTech}
                        className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    {errors.technologies && <p className="mb-2 text-sm text-red-400">{errors.technologies}</p>}
                    <div className="flex flex-wrap gap-2">
                      {formData.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm flex items-center gap-2"
                        >
                          {tech}
                          <button
                            type="button"
                            onClick={() => handleRemoveTech(tech)}
                            className="text-dark-400 hover:text-red-400"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* URLs */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Image URL</label>
                      <input
                        type="text"
                        name="image_url"
                        value={formData.image_url}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white placeholder:text-dark-500 ${
                                   errors.image_url ? 'border-red-500' : 'border-white/10'
                                 }`}
                        placeholder="https://example.com/image.jpg"
                      />
                      {errors.image_url && <p className="mt-1 text-sm text-red-400">{errors.image_url}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Demo URL</label>
                      <input
                        type="text"
                        name="demo_url"
                        value={formData.demo_url}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white placeholder:text-dark-500 ${
                                   errors.demo_url ? 'border-red-500' : 'border-white/10'
                                 }`}
                        placeholder="https://demo.example.com"
                      />
                      {errors.demo_url && <p className="mt-1 text-sm text-red-400">{errors.demo_url}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">GitHub URL</label>
                      <input
                        type="text"
                        name="github_url"
                        value={formData.github_url}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-dark-800/50 border rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white placeholder:text-dark-500 ${
                                   errors.github_url ? 'border-red-500' : 'border-white/10'
                                 }`}
                        placeholder="https://github.com/user/repo"
                      />
                      {errors.github_url && <p className="mt-1 text-sm text-red-400">{errors.github_url}</p>}
                    </div>
                  </div>

                  {/* Category & Status */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white"
                      >
                        <option value="web">Web App</option>
                        <option value="mobile">Mobile App</option>
                        <option value="ai">AI/ML</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg 
                                 focus:border-primary-500 outline-none transition-all text-white"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  {/* Featured Toggle */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="featured"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                      className="w-5 h-5 rounded border-white/10 bg-dark-800/50 text-primary-500 focus:ring-primary-500"
                    />
                    <label htmlFor="featured" className="text-sm font-medium">
                      Mark as Featured Project
                    </label>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Saving...
                        </>
                      ) : (
                        project ? 'Update Project' : 'Create Project'
                      )}
                    </button>
                  </div>
                </form>

                {/* Live Preview */}
                <div className="hidden lg:block">
                  <div className="sticky top-24">
                    <h3 className="text-sm font-medium text-dark-400 mb-4">Live Preview</h3>
                    <div className="glass overflow-hidden">
                      {/* Preview Image */}
                      <div className="relative h-48 bg-dark-800">
                        {formData.image_url ? (
                          <img
                            src={formData.image_url}
                            alt="Preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none'
                            }}
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-4xl opacity-50">💻</span>
                          </div>
                        )}
                        {formData.featured && (
                          <span className="absolute top-3 right-3 px-2 py-1 text-xs bg-primary-500/80 text-white rounded-full">
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Preview Content */}
                      <div className="p-5">
                        <h4 className="text-lg font-bold mb-1">
                          {formData.title || 'Project Title'}
                        </h4>
                        <p className="text-dark-400 text-sm mb-3 line-clamp-2">
                          {formData.description || 'Project description will appear here...'}
                        </p>

                        {/* Preview Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {formData.technologies.slice(0, 4).map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 text-xs bg-white/5 text-dark-300 rounded border border-white/10"
                            >
                              {tech}
                            </span>
                          ))}
                          {formData.technologies.length > 4 && (
                            <span className="px-2 py-1 text-xs text-dark-500">
                              +{formData.technologies.length - 4} more
                            </span>
                          )}
                        </div>

                        {/* Preview Status */}
                        <div className="mt-4 flex justify-between items-center">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            formData.status === 'published'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {formData.status}
                          </span>
                          <span className="text-xs text-dark-500 capitalize">
                            {formData.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
