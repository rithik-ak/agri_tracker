# Internship Management System

A simple role-based access control system for Admin, Student, and Employee using React frontend and Express backend.

## Features
- Admin, Student, and Employee roles
- Role-based UI and route access
- Resume and certificate upload for students/employees
- Simple login simulation with in-memory users

## Setup
1. Install server dependencies:
   ```bash
   npm install
   ```
2. Install client dependencies:
   ```bash
   cd client
   npm install
   ```
3. Run both server and client:
   ```bash
   npm run dev
   ```

## API
- `POST /api/auth/login`
- `GET /api/profile`
- `POST /api/upload/resume`
- `POST /api/upload/certificate`
- `GET /api/users` (admin only)
