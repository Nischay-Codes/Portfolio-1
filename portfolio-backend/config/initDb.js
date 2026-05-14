import { query } from './database.js'
import bcrypt from 'bcryptjs'

/**
 * Initialize Database Schema
 * Creates all necessary tables if they don't exist
 */
const initDatabase = async () => {
  try {
    // Projects table
    await query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        long_description TEXT,
        image_url VARCHAR(500),
        demo_url VARCHAR(500),
        github_url VARCHAR(500),
        technologies TEXT[],
        category VARCHAR(50) DEFAULT 'web',
        featured BOOLEAN DEFAULT false,
        status VARCHAR(20) DEFAULT 'published',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)
    console.log('✅ Projects table created')

    // Skills table
    await query(`
      CREATE TABLE IF NOT EXISTS skills (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        level INTEGER DEFAULT 0,
        category VARCHAR(50) NOT NULL,
        icon VARCHAR(10),
        color VARCHAR(100),
        display_order INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)
    console.log('✅ Skills table created')

    // Messages table (for contact form)
    await query(`
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255),
        message TEXT NOT NULL,
        read BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)
    console.log('✅ Messages table created')

    // Content table (for editable profile content)
    await query(`
      CREATE TABLE IF NOT EXISTS content (
        id SERIAL PRIMARY KEY,
        key VARCHAR(100) UNIQUE NOT NULL,
        section VARCHAR(50) NOT NULL,
        value TEXT NOT NULL,
        label VARCHAR(255),
        description TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)
    console.log('✅ Content table created')

    // Users table (for admin authentication)
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100),
        role VARCHAR(20) DEFAULT 'admin',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)
    console.log('✅ Users table created')

    // Insert sample projects if table is empty
    const projectsCheck = await query('SELECT COUNT(*) FROM projects')
    if (parseInt(projectsCheck.rows[0].count) === 0) {
      await query(`
        INSERT INTO projects (title, description, technologies, category, featured, status, github_url) VALUES
        ('Heart Rate Monitoring System', 'Health-oriented monitoring flow: capture heart-rate data, visualize trends, and keep the interface calm and readable so signal quality matters more than decoration.', ARRAY['Java', 'Signals', 'UI', 'Data handling'], 'systems', true, 'published', 'https://github.com/Nischay-Codes/heart-rate-monitoring-system'),
        ('Smart Accident Detection System', 'Safety-focused pipeline that combines sensing and software: detect risky patterns, structure alerts, and keep the logic testable so the system stays understandable as rules evolve.', ARRAY['Python', 'CV / signals', 'Backend', 'Alerts'], 'systems', true, 'published', 'https://github.com/Nischay-Codes/smart-accident-detection-system'),
        ('EduForge ERP System', 'ERP-style academic management: roles, structured records, and workflows that mirror real institutions—prioritizing data integrity and modular growth over a one-off demo.', ARRAY['Full-stack', 'PostgreSQL', 'REST', 'Business logic'], 'web', true, 'published', 'https://github.com/Nischay-Codes/EduForge-ERP-System')
      `)
      console.log('✅ Sample projects inserted')
    }

    // Insert default content if table is empty
    const contentCheck = await query('SELECT COUNT(*) FROM content')
    if (parseInt(contentCheck.rows[0].count) === 0) {
      await query(`
        INSERT INTO content (key, section, value, label, description) VALUES
        ('hero_tagline', 'hero', 'I build end-to-end systems that blend backend rigor with frontend polish—shipping real projects, experimenting with AI where it matters, and staying grounded in maintainability over hype.', 'Hero Tagline', 'Main hero section tagline'),
        ('about_intro', 'about', 'I''m Nischay Kumar—a full-stack engineer who builds complete systems from databases to UIs. I care about understanding end-to-end behavior: data integrity, API design, performance under load, and interfaces that respect the user.', 'About Intro', 'About section introduction'),
        ('about_body', 'about', 'I built strong foundations in Java and backend systems, then expanded into full-stack work and AI integration. I use problem-solving frameworks (DSA, system design) as tools for shipping, not for interview performance. My focus: maintainable code, clear data flows, APIs that don''t surprise you, and UIs that feel native. I''m drawn to projects where reliability matters—education, health, safety systems—where the boring stuff (error handling, observability, testing) is actually interesting.', 'About Body', 'About section main content'),
        ('about_focus', 'about', 'Full-Stack + AI', 'Focus Area', 'Current professional focus')
      `)
      console.log('✅ Default content inserted')
    }

    // Create default admin user if no users exist
    const usersCheck = await query('SELECT COUNT(*) FROM users')
    if (parseInt(usersCheck.rows[0].count) === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10)
      await query(`
        INSERT INTO users (email, password, name, role)
        VALUES ($1, $2, $3, $4)
      `, ['admin@example.com', hashedPassword, 'Nischay Kumar', 'admin'])
      console.log('✅ Default admin user created')
      console.log('   📧 Email: admin@example.com')
      console.log('   🔑 Password: admin123')
      console.log('   ⚠️  Please change the password after first login!')
    }

    console.log('🎉 Database initialization complete!')
  } catch (error) {
    console.error('❌ Database initialization error:', error)
    throw error
  }
}

export default initDatabase
