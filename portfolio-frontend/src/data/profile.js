/**
 * Personal portfolio copy & links (single source of truth for content).
 */
export const PROFILE = {
  name: 'Nischay Kumar',
  shortName: 'Nischay',
  title: 'Full-Stack Engineer + AI Systems Builder',
  heroRoles: [
    'Full-Stack Engineer',
    'AI Systems Explorer',
    'Systems Builder',
    'Building in Public',
  ],
  heroTagline:
    'I build end-to-end systems that blend backend rigor with frontend polish—shipping real projects, experimenting with AI where it matters, and staying grounded in maintainability over hype.',
  heroBadges: ['Java', 'PostgreSQL', 'Node.js', 'React', 'REST APIs'],
  location: 'India',
  availability: 'Open to internships & collaboration',
  linkedin: 'https://www.linkedin.com/in/nischay-kumar26',
  github: 'https://github.com/Nischay-Codes',
  instagram: 'https://www.instagram.com/nischay._.kumar',
  aboutIntro:
    "I'm Nischay Kumar—a full-stack engineer who builds complete systems from databases to UIs. I care about understanding end-to-end behavior: data integrity, API design, performance under load, and interfaces that respect the user.",
  aboutBody:
    "I built strong foundations in Java and backend systems, then expanded into full-stack work and AI integration. I use problem-solving frameworks (DSA, system design) as tools for shipping, not for interview performance. My focus: maintainable code, clear data flows, APIs that don't surprise you, and UIs that feel native. I'm drawn to projects where reliability matters—education, health, safety systems—where the boring stuff (error handling, observability, testing) is actually interesting.",
  goals: [
    {
      title: 'Master end-to-end systems',
      text: 'Deep API design, database optimization, cloud deployment, and shipping features I can explain at every layer.',
    },
    {
      title: 'Leverage AI strategically',
      text: 'Integrate AI into products where it genuinely improves outcomes—not as decoration. Understand both the capability and the risk.',
    },
    {
      title: 'Build for reliability',
      text: 'Contribute to systems where failure isn\'t an option: education, health-adjacent tech, safety tools, and infrastructure people depend on.',
    },
    {
      title: 'Compound through consistency',
      text: 'Maintain a sustainable rhythm: code, test, review, document, ship. Small disciplined wins compound into strong products.',
    },
  ],
  achievements: [
    'Shipped 3 production-ready systems on GitHub: health monitoring (sensors → signals → UI), incident detection (CV → real-time alerts), and ERP (roles, permissions, complex workflows).',
    'Fluent across the stack: Java & Python for systems work, Node.js + PostgreSQL for backends, React for interfaces. Choose the right tool for the problem.',
    'Built observable, testable systems: DSA → clear data structures, backend → clean APIs, frontend → responsive UIs. Boring wins over flashy.',
    'Self-directed architect: foundations → backend mastery → full-stack execution → AI experimentation. Each phase built on the last.',
  ],
  projects: [
    {
      id: 1,
      title: 'Heart Rate Monitoring System',
      description:
        'A health-monitoring style application that captures heart-rate signals, visualizes trends, and keeps the UX simple enough to trust at a glance—focused on reliable data flow and clear feedback rather than flashy charts.',
      technologies: ['Java', 'Sensors / signals', 'UI', 'Data handling'],
      category: 'systems',
      featured: true,
      github_url: 'https://github.com/Nischay-Codes/heart-rate-monitoring-system',
      demo_url: '',
    },
    {
      id: 2,
      title: 'Smart Accident Detection System',
      description:
        'An incident-oriented system concept built around detecting risky patterns and raising timely alerts—combining signal processing ideas with practical software structure so the pipeline stays understandable and testable.',
      technologies: ['Python', 'Computer vision / signals', 'Backend logic', 'Alerts'],
      category: 'systems',
      featured: true,
      github_url: 'https://github.com/Nischay-Codes/smart-accident-detection-system',
      demo_url: '',
    },
    {
      id: 3,
      title: 'EduForge ERP System',
      description:
        'An ERP-style academic management build: roles, structured records, and workflows that mirror how institutions actually operate—prioritizing data integrity, modular features, and a path toward scaling as modules grow.',
      technologies: ['Full-stack', 'PostgreSQL', 'REST', 'Business logic'],
      category: 'web',
      featured: true,
      github_url: 'https://github.com/Nischay-Codes/EduForge-ERP-System',
      demo_url: '',
    },
  ],
  skills: [
    { name: 'Java', level: 78, category: 'backend', icon: '☕', color: 'from-orange-400 to-red-500' },
    { name: 'Advanced Java', level: 72, category: 'backend', icon: '◆', color: 'from-red-400 to-rose-600' },
    { name: 'Python', level: 70, category: 'backend', icon: '🐍', color: 'from-emerald-400 to-green-600' },
    { name: 'PostgreSQL', level: 66, category: 'backend', icon: '🐘', color: 'from-blue-400 to-indigo-600' },
    { name: 'Node.js', level: 58, category: 'backend', icon: '💚', color: 'from-green-400 to-emerald-600' },
    { name: 'Express.js', level: 56, category: 'backend', icon: '⚡', color: 'from-slate-400 to-slate-600' },
    { name: 'REST APIs', level: 64, category: 'backend', icon: '🔌', color: 'from-violet-400 to-purple-600' },
    { name: 'JavaScript', level: 68, category: 'frontend', icon: '🟨', color: 'from-yellow-400 to-amber-500' },
    { name: 'HTML', level: 80, category: 'frontend', icon: '🌐', color: 'from-orange-400 to-pink-500' },
    { name: 'CSS', level: 74, category: 'frontend', icon: '🎨', color: 'from-sky-400 to-blue-500' },
    { name: 'React', level: 61, category: 'frontend', icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
    { name: 'Git', level: 73, category: 'tools', icon: '📦', color: 'from-orange-400 to-red-500' },
    { name: 'Docker', level: 56, category: 'tools', icon: '🐳', color: 'from-blue-400 to-cyan-600' },
    { name: 'Linux', level: 60, category: 'tools', icon: '🐧', color: 'from-yellow-400 to-orange-500' },
    { name: 'AWS', level: 50, category: 'tools', icon: '☁️', color: 'from-orange-400 to-amber-500' },
  ],
  journey: [
    {
      year: 'Now',
      title: 'Full-stack & AI-integrated builds',
      company: 'Personal projects',
      description:
        'Connecting backends to real UIs and experimenting with AI where it improves outcomes—not as decoration. Focusing on structure, tests where they matter, and deployable slices instead of endless boilerplate.',
      type: 'milestone',
      icon: '🛰️',
    },
    {
      year: 'Recent',
      title: 'Backend depth & real systems',
      company: 'Learning + projects',
      description:
        'Leveled up on APIs, persistence with PostgreSQL, and Linux-side workflows. Built projects that forced me to think about data integrity, error handling, and what happens when inputs are messy.',
      type: 'work',
      icon: '🧱',
    },
    {
      year: 'Earlier',
      title: 'Java & program construction',
      company: 'Foundations',
      description:
        'Moved from syntax to structure: OOP, collections, and building small programs that actually did something. This is where backend clicked—software as a system, not a snippet.',
      type: 'work',
      icon: '☕',
    },
    {
      year: 'Along the way',
      title: 'DSA with a shipping mindset',
      company: 'Practice',
      description:
        'Used data structures and algorithms to sharpen problem decomposition—not as a performance art, but as a way to write clearer logic in real projects when edge cases show up.',
      type: 'milestone',
      icon: '🧩',
    },
    {
      year: 'Start',
      title: 'Programming fundamentals',
      company: 'First steps',
      description:
        'Started like most people do: loops, conditionals, debugging for hours, and learning that consistency beats intensity. The goal was simple—get comfortable thinking in code.',
      type: 'milestone',
      icon: '🌱',
    },
  ],
}
