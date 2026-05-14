import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import projectService from '../services/projectService'
import messageService from '../services/messageService'
import skillService from '../services/skillService'
import contentService from '../services/contentService'
import ProjectModal from '../components/admin/ProjectModal'
import SkillsModal from '../components/admin/SkillsModal'
import ContentModal from '../components/admin/ContentModal'

/**
 * Admin Dashboard Page
 * Protected route for managing portfolio content
 */
const Admin = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [activeTab, setActiveTab] = useState('projects')
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [skills, setSkills] = useState([])
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSkillsModalOpen, setIsSkillsModalOpen] = useState(false)
  const [isContentModalOpen, setIsContentModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [editingSkill, setEditingSkill] = useState(null)
  const [editingContent, setEditingContent] = useState(null)

  const tabs = [
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'content', label: 'Content', icon: '✏️' },
    { id: 'messages', label: 'Messages', icon: '✉️' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ]

  // Fetch data on mount
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [projectsData, messagesData, skillsData, contentData] = await Promise.all([
        projectService.getProjects({ status: 'all' }).catch(() => []),
        messageService.getMessages().catch(() => []),
        skillService.getSkills().catch(() => []),
        contentService.getAllContent().catch(() => []),
      ])
      setProjects(projectsData)
      setMessages(messagesData)
      setSkills(skillsData)
      setContent(contentData)
    } catch (error) {
      console.error('Failed to fetch admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleDeleteProject = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectService.deleteProject(id)
        setProjects(projects.filter(p => p.id !== id))
      } catch (error) {
        console.error('Failed to delete project:', error)
      }
    }
  }

  const handleDeleteMessage = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await messageService.deleteMessage(id)
        setMessages(messages.filter(m => m.id !== id))
      } catch (error) {
        console.error('Failed to delete message:', error)
      }
    }
  }

  // Open modal for new project
  const handleAddProject = () => {
    setEditingProject(null)
    setIsModalOpen(true)
  }

  // Open modal for editing project
  const handleEditProject = (project) => {
    setEditingProject(project)
    setIsModalOpen(true)
  }

  // Save project (create or update)
  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject) {
        // Update existing project
        const updated = await projectService.updateProject(editingProject.id, projectData)
        setProjects(projects.map(p => p.id === editingProject.id ? updated : p))
      } else {
        // Create new project
        const created = await projectService.createProject(projectData)
        setProjects([created, ...projects])
      }
    } catch (error) {
      console.error('Failed to save project:', error)
      throw error
    }
  }

  // Skills handlers
  const handleAddSkill = () => {
    setEditingSkill(null)
    setIsSkillsModalOpen(true)
  }

  const handleEditSkill = (skill) => {
    setEditingSkill(skill)
    setIsSkillsModalOpen(true)
  }

  const handleSaveSkill = async (skillData) => {
    try {
      if (editingSkill) {
        const updated = await skillService.updateSkill(editingSkill.id, skillData)
        setSkills(skills.map(s => s.id === editingSkill.id ? updated : s))
      } else {
        const created = await skillService.createSkill(skillData)
        setSkills([...skills, created])
      }
    } catch (error) {
      console.error('Failed to save skill:', error)
      throw error
    }
  }

  const handleDeleteSkill = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await skillService.deleteSkill(id)
        setSkills(skills.filter(s => s.id !== id))
      } catch (error) {
        console.error('Failed to delete skill:', error)
      }
    }
  }

  // Content handlers
  const handleAddContent = () => {
    setEditingContent(null)
    setIsContentModalOpen(true)
  }

  const handleEditContent = (contentItem) => {
    setEditingContent(contentItem)
    setIsContentModalOpen(true)
  }

  const handleSaveContent = async (contentData) => {
    try {
      const saved = await contentService.upsertContent(contentData)
      const existingIndex = content.findIndex(c => c.key === contentData.key)
      if (existingIndex >= 0) {
        setContent(content.map((c, i) => i === existingIndex ? saved : c))
      } else {
        setContent([...content, saved])
      }
    } catch (error) {
      console.error('Failed to save content:', error)
      throw error
    }
  }

  const handleDeleteContent = async (key) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      try {
        await contentService.deleteContentByKey(key)
        setContent(content.filter(c => c.key !== key))
      } catch (error) {
        console.error('Failed to delete content:', error)
      }
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-lg">{user?.name?.charAt(0) || 'A'}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Welcome, {user?.name || 'Admin'}</h1>
              <p className="text-dark-400 text-sm">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/" className="btn-secondary text-sm">
              View Portfolio
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Total Projects', value: projects.length, icon: '📁', color: 'primary' },
            { label: 'Total Skills', value: skills.length, icon: '⚡', color: 'purple' },
            { label: 'Content Items', value: content.length, icon: '✏️', color: 'cyan' },
            { label: 'Unread Messages', value: messages.filter(m => !m.read).length, icon: '✉️', color: 'green' },
          ].map((stat, index) => (
            <div key={index} className="glass p-4 flex items-center gap-4">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-dark-400 text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white/5 text-dark-400 hover:bg-white/10'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6"
        >
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Your Projects</h2>
                    <button onClick={handleAddProject} className="btn-primary text-sm">+ Add Project</button>
                  </div>

                  {projects.length === 0 ? (
                    <p className="text-dark-400 text-center py-8">No projects yet</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
                            <th className="text-left py-3 px-4 text-dark-400 font-medium">Status</th>
                            <th className="text-left py-3 px-4 text-dark-400 font-medium">Featured</th>
                            <th className="text-left py-3 px-4 text-dark-400 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((project) => (
                            <tr key={project.id} className="border-b border-white/5 hover:bg-white/5">
                              <td className="py-4 px-4">{project.title}</td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  project.status === 'published'
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-yellow-500/20 text-yellow-400'
                                }`}>
                                  {project.status}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                {project.featured ? (
                                  <span className="text-primary-400">⭐ Yes</span>
                                ) : (
                                  <span className="text-dark-500">No</span>
                                )}
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleEditProject(project)}
                                    className="px-3 py-1 text-sm bg-primary-500/20 text-primary-400 rounded hover:bg-primary-500/30 transition-colors"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProject(project.id)}
                                    className="px-3 py-1 text-sm bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Skills</h2>
                    <button onClick={handleAddSkill} className="btn-primary text-sm">+ Add Skill</button>
                  </div>

                  {skills.length === 0 ? (
                    <p className="text-dark-400 text-center py-8">No skills yet</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {skills.map((skill) => (
                        <div key={skill.id} className="glass p-4 flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <span className="text-3xl">{skill.icon}</span>
                            <div>
                              <h3 className="font-semibold">{skill.name}</h3>
                              <p className="text-dark-400 text-sm capitalize">{skill.category}</p>
                              <div className="mt-2 w-48 h-2 bg-dark-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full bg-gradient-to-r ${skill.color}`}
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                              <p className="text-xs text-dark-400 mt-1">{skill.level}% proficiency</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditSkill(skill)}
                              className="px-3 py-1 text-sm bg-primary-500/20 text-primary-400 rounded hover:bg-primary-500/30 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteSkill(skill.id)}
                              className="px-3 py-1 text-sm bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'content' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Content</h2>
                    <button onClick={handleAddContent} className="btn-primary text-sm">+ Add Content</button>
                  </div>

                  {content.length === 0 ? (
                    <p className="text-dark-400 text-center py-8">No content yet</p>
                  ) : (
                    <div className="space-y-4">
                      {content.map((item) => (
                        <div key={item.id} className="p-4 bg-white/5 border border-white/10 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold">{item.label || item.key}</h3>
                              <p className="text-dark-400 text-xs">Key: {item.key}</p>
                              <p className="text-dark-400 text-xs">Section: {item.section}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditContent(item)}
                                className="px-3 py-1 text-sm bg-primary-500/20 text-primary-400 rounded hover:bg-primary-500/30 transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteContent(item.key)}
                                className="px-3 py-1 text-sm bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="text-dark-300 text-sm line-clamp-2">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold mb-6">Contact Messages</h2>

                  {messages.length === 0 ? (
                    <p className="text-dark-400 text-center py-8">No messages yet</p>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <div key={msg.id} className={`p-4 rounded-lg border ${msg.read ? 'bg-white/5 border-white/10' : 'bg-primary-500/5 border-primary-500/20'}`}>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold">{msg.name}</h3>
                              <p className="text-dark-400 text-sm">{msg.email}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-dark-500 text-xs">
                                {new Date(msg.created_at).toLocaleDateString()}
                              </span>
                              <button
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="text-red-400 hover:text-red-300 text-sm"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          {msg.subject && <p className="text-primary-400 text-sm mb-2">{msg.subject}</p>}
                          <p className="text-dark-300 text-sm">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="max-w-md mx-auto">
                  <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full px-4 py-3 bg-dark-800/50 border border-white/10 rounded-lg"
                        disabled
                      />
                    </div>
                    <button className="btn-primary w-full">Save Changes</button>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={editingProject}
        onSave={handleSaveProject}
      />

      {/* Skills Modal */}
      <SkillsModal
        isOpen={isSkillsModalOpen}
        onClose={() => setIsSkillsModalOpen(false)}
        skill={editingSkill}
        onSave={handleSaveSkill}
      />

      {/* Content Modal */}
      <ContentModal
        isOpen={isContentModalOpen}
        onClose={() => setIsContentModalOpen(false)}
        contentItem={editingContent}
        onSave={handleSaveContent}
      />
    </div>
  )
}

export default Admin
