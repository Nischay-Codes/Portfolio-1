# 🚀 Premium Developer Portfolio

A modern, full-stack developer portfolio with admin dashboard, built with React, Node.js, and PostgreSQL.

## 📋 Tech Stack

### Frontend
- **React 18** + Vite - Fast, modern React development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth, Apple-style animations
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** + Express - RESTful API server
- **PostgreSQL** - Relational database
- **JWT** - Secure authentication
- **Bcrypt** - Password hashing

## 🏗️ Project Structure

```
Portfolio/
├── portfolio-frontend/     # React client
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API service functions
│   │   └── utils/          # Helper utilities
│   └── ...
│
├── portfolio-backend/      # Express server
│   ├── config/             # Database & JWT config
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Auth middleware
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   └── ...
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL installed and running

### Installation

1. **Clone and install dependencies:**
   ```bash
   # Frontend
   cd portfolio-frontend
   npm install

   # Backend
   cd ../portfolio-backend
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cd portfolio-backend
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Create PostgreSQL database:**
   ```sql
   CREATE DATABASE portfolio_db;
   ```

4. **Start the development servers:**
   ```bash
   # Terminal 1 - Backend
   cd portfolio-backend
   npm run dev

   # Terminal 2 - Frontend
   cd portfolio-frontend
   npm run dev
   ```

5. **Open your browser:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## 🎨 Features

### Public Portfolio
- ✨ Cinematic hero section with animations
- 👤 About section
- 🛠️ Skills showcase
- 📁 Dynamic projects (fetched from API)
- 📈 Journey/timeline
- 📬 Contact form

### Admin Dashboard
- 🔐 JWT authentication
- ➕ Add new projects
- ✏️ Edit existing projects
- 🗑️ Delete projects
- 📊 Real-time updates

## 🎯 Animation Style

- Apple-style smoothness
- Scroll-triggered animations
- Floating gradient orbs
- Glassmorphism effects
- Elegant page transitions

## 📝 Development Progress

### ✅ Completed
- [x] Project architecture
- [x] Folder structure
- [x] Frontend setup (Vite + React)
- [x] Tailwind CSS configuration
- [x] Initial layout (Navbar, Footer)
- [x] Basic page routing
- [x] Backend Express setup

### 🔄 In Progress
- [ ] Hero section with animations
- [ ] About section
- [ ] Skills section
- [ ] Projects section (with API)
- [ ] Journey timeline
- [ ] Contact form

### 📋 Upcoming
- [ ] PostgreSQL database setup
- [ ] JWT authentication
- [ ] Admin CRUD operations
- [ ] Protected routes
- [ ] Form validation

---


