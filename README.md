# 🌿 EthioSira — Ethiopian Job Portal

> Your Career, Our Mission — Ethiopia's premier job aggregator portal connecting job seekers with top employers.

![Status](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MySQL](https://img.shields.io/badge/Database-MySQL-orange)
![Cloudinary](https://img.shields.io/badge/Images-Cloudinary-blue)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black)

🌐 **Live Demo:** [https://ethiosira-frontend.vercel.app](https://ethiosira-frontend.vercel.app)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Author](#author)

---

## 📖 Overview

EthioSira (Sira = Work in Amharic) is a full-stack job portal built for the Ethiopian job market. Admins curate and post jobs sourced from official company websites. Users register, browse jobs, save their favorites, and apply directly through the source link. The platform also features a company directory and a blog section.

Built entirely from scratch as a solo project covering database design, REST API development, frontend UI, Cloudinary image uploads, session timeout security, and full cloud deployment.

---

## ✨ Features

### 👤 User Side
- Browse all jobs with search, category, type, and location filters
- Save favorite jobs to a personal saved jobs list
- View detailed job listings with apply button redirecting to source URL
- User profile management with avatar upload
- Change password from account settings
- Session timeout with 60-second countdown warning modal

### 🔧 Admin Side
- Full job management — create, edit, delete, toggle active/inactive
- Company management — logo upload via Cloudinary, industry, location
- Blog management — cover image upload, categories, publish/draft toggle
- Contact form message management
- Featured job and company controls

### ⚙️ Technical Highlights
- JWT authentication with session timeout (10 min inactivity)
- Pagination on all listings — jobs (5/page), companies (20/page), blog (3/page)
- Cloudinary image storage for company logos, blog covers, and user avatars
- Company slideshow on homepage
- CORS protection with exact origin matching
- Rate limiting and Helmet security headers

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT + bcryptjs |
| Image Storage | Cloudinary (multer-storage-cloudinary) |
| Security | Helmet, express-rate-limit |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |
| Database Host | Clever Cloud |

---

## 🏗️ Project Structure
ethiosira/
│
├── frontend/                        # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Sticky navbar with user dropdown
│   │   │   ├── Footer.jsx
│   │   │   ├── AdminLayout.jsx      # Admin sidebar layout
│   │   │   └── Pagination.jsx       # Reusable pagination component
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # JWT auth + session timeout modal
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Hero, company slideshow, featured jobs
│   │   │   ├── Jobs.jsx             # Job listings with filters
│   │   │   ├── JobDetail.jsx        # Full job details and apply button
│   │   │   ├── Companies.jsx        # Company directory
│   │   │   ├── CompanyDetail.jsx    # Company profile and jobs
│   │   │   ├── Blog.jsx             # Blog listing
│   │   │   ├── BlogDetail.jsx       # Full blog post
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── UserProfile.jsx      # Profile, saved jobs, security
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── AdminJobs.jsx
│   │   │       ├── AdminCompanies.jsx
│   │   │       └── AdminBlog.jsx
│   │   └── utils/
│   │       └── api.js               # Axios with JWT interceptor
│   └── vercel.json                  # SPA routing rewrites
│
└── backend/                         # Node.js + Express
└── src/
├── config/
│   ├── db.js                # MySQL pool
│   └── cloudinary.js        # Multer + Cloudinary configs
├── middleware/
│   ├── auth.js              # protect + authorize
│   └── rateLimiter.js
└── routes/
├── auth.js
├── public.js            # Jobs, companies, blog (public)
├── user.js              # Saved jobs, profile, avatar
└── admin.js             # Full admin CRUD

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8+
- Cloudinary account

### 1. Clone the repositories

```bash
git clone https://github.com/amiroph/ethiosira-backend.git
git clone https://github.com/amiroph/ethiosira-frontend.git
```

### 2. Set up the backend

```bash
cd ethiosira-backend
npm install
```

Create `.env` file (see [Environment Variables](#environment-variables) below).

Run the MySQL schema in your MySQL client to create all tables, then seed the admin:

```sql
INSERT INTO users (name, email, password, role)
VALUES ('Admin', 'admin@ethiosira.com',
'$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');
```

Start the server:

```bash
npm run dev
# Runs on http://localhost:5000
```

### 3. Set up the frontend

```bash
cd ethiosira-frontend
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
# Runs on http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend `.env`

```env
PORT=5000

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_PORT=3306
DB_NAME=ethiosira

# JWT
JWT_SECRET=ethiosira_secret_key_2026
JWT_EXPIRES_IN=7d

# CORS
CLIENT_URL=http://localhost:5173

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📡 API Endpoints

### Public

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stats` | Platform statistics |
| GET | `/api/jobs` | Jobs with filters and pagination |
| GET | `/api/jobs/:slug` | Single job detail |
| GET | `/api/companies` | Companies with pagination |
| GET | `/api/companies/:slug` | Company profile with jobs |
| GET | `/api/blogs` | Blog posts with pagination |
| GET | `/api/blogs/:slug` | Single blog post |
| GET | `/api/featured-jobs` | Featured jobs for homepage |
| GET | `/api/featured-companies` | Featured companies for slideshow |

### Auth

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/me` | Get current user |

### User — JWT required

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/saved-jobs` | Get saved jobs |
| POST | `/api/user/saved-jobs` | Save a job |
| DELETE | `/api/user/saved-jobs/:jobId` | Unsave a job |
| GET | `/api/user/profile` | Get profile |
| PUT | `/api/user/profile` | Update profile |
| PUT | `/api/user/avatar` | Upload avatar |
| PUT | `/api/user/change-password` | Change password |

### Admin — JWT + admin role required

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Dashboard stats |
| CRUD | `/api/admin/jobs` | Job management |
| CRUD | `/api/admin/companies` | Company management with logo upload |
| CRUD | `/api/admin/blogs` | Blog management with image upload |

---

## 🌍 Deployment

| Layer | Platform | URL |
|---|---|---|
| Frontend | Vercel | [ethiosira-frontend.vercel.app](https://ethiosira-frontend.vercel.app) |
| Backend | Render | Render managed service |
| Database | Clever Cloud | MySQL managed instance |
| Images | Cloudinary | Folder: `ethiosira/` |

---

## 👨‍💻 Author

**Amanuel Adamu Shifera**

- 🌐 Portfolio: [amiroph.github.io](https://amiroph.github.io/amanueladamu.github.io/)
- 💼 GitHub: [@amiroph](https://github.com/amiroph)
- ✉️ Email: amannice77@gmail.com
- 📞 Phone: +251-924073032

---

## 📄 License

This project is built for portfolio and demonstration purposes.