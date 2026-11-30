# Project Management Tool (MERN Stack)

## 🚀 Quick Start (Running on a New Laptop / Downloaded ZIP)

### Method 1: One-Click Run (Windows)
1. Extract the downloaded ZIP file.
2. In the project folder, double-click **`start-dev.bat`**.
3. It will automatically:
   - Create `.env` files from `.env.example` templates if missing.
   - Install backend and frontend dependencies (`npm install`).
   - Start both Backend (Port 5000) and Frontend (Port 5173) in two separate windows.
4. If this is a fresh setup, open `backend/.env` and ensure your `MONGO_URI` has your database password.
5. Open **http://localhost:5173** in your browser!

### Method 2: Manual Terminal Setup
1. **Setup Environment Files**:
   - In `backend/`: copy `.env.example` to `.env` and fill in your `MONGO_URI`.
   - In `frontend/`: copy `.env.example` to `.env`.
2. **Terminal 1 (Backend)**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. **Terminal 2 (Frontend)**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open **http://localhost:5173** in your browser.

> Note: `backend/.env` and `frontend/.env` contain real config and are already `.gitignore`d — never commit them to GitHub. The `.env.example` files are just templates for reference, kept for anyone re-cloning the repo fresh.

---

A full-stack Project Management Tool built with **MongoDB, Express.js, React.js, and Node.js (MERN)**. Built as a 1-month MERN Stack internship project. Includes authentication, project & task management, a Kanban board, task comments, and a dashboard with progress stats.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Local Setup](#local-setup)
5. [Environment Variables](#environment-variables)
6. [API Documentation](#api-documentation)
7. [Deployment Guide](#deployment-guide)
8. [Sample MongoDB Data](#sample-mongodb-data)

---

## Features

**Authentication**
- User registration & login with hashed passwords (bcrypt)
- JWT-based authentication
- Protected routes (frontend & backend)
- Logout

**Projects**
- Create, view, edit, delete projects
- Each project has name, description, start date, end date

**Tasks**
- Create, view, edit, delete tasks
- Each task belongs to a project
- Status: To Do / In Progress / Completed

**Kanban Board**
- Tasks grouped into 3 columns by status
- Drag-and-drop to change status (with a dropdown fallback for touch devices)

**Comments**
- Every task has a comment thread for team collaboration

**Dashboard**
- Total Projects, Total Tasks, Completed Tasks, Pending Tasks
- Simple progress bars showing task breakdown

---

## Tech Stack

| Layer     | Technology                          |
|-----------|--------------------------------------|
| Frontend  | React.js (Vite), Tailwind CSS, Axios, React Router |
| Backend   | Node.js, Express.js                  |
| Database  | MongoDB Atlas (Mongoose ODM)         |
| Auth      | JWT, bcryptjs                        |
| Deployment| Netlify (frontend), Render (backend) |

---

## Folder Structure

```
project-management-tool/
│
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Task.js
│   │   └── Comment.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── taskController.js
│   │   ├── commentController.js
│   │   └── dashboardController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── commentRoutes.js
│   │   └── dashboardRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/axios.js          # Axios instance + interceptors
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   │   ├── Layout.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProjectCard.jsx
    │   │   ├── ProjectFormModal.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskFormModal.jsx
    │   │   ├── CommentSection.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Projects.jsx
    │   │   ├── ProjectDetails.jsx
    │   │   └── KanbanBoard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

This follows an **MVC-style architecture** on the backend:
- **Models** = MongoDB schemas (Mongoose)
- **Controllers** = business logic
- **Routes** = API endpoints, mapped to controllers

---

## Local Setup

### Prerequisites
- Node.js (v18+)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account

### 1. Clone / Extract the project
```bash
cd project-management-tool
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MongoDB Atlas URI + JWT secret
npm run dev
```
Backend runs at `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
# Default VITE_API_URL=http://localhost:5000/api works for local dev
npm run dev
```
Frontend runs at `http://localhost:5173`.

### 4. Test it
- Go to `http://localhost:5173`
- Register a new account
- Create a project, add tasks, drag them across the Kanban board, add comments

---

## Environment Variables

### backend/.env
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/project-management-tool?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

**Never commit your real `.env` file.** Only `.env.example` should be committed to Git.

---

## API Documentation

Base URL (local): `http://localhost:5000/api`

### Auth Routes (`/api/auth`)

| Method | Endpoint      | Access  | Description                |
|--------|---------------|---------|-----------------------------|
| POST   | `/register`   | Public  | Register a new user          |
| POST   | `/login`      | Public  | Login and receive JWT token  |
| GET    | `/profile`    | Private | Get logged-in user's profile |

**Register — Request body**
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "password123" }
```
**Response**
```json
{ "_id": "...", "name": "Jane Doe", "email": "jane@example.com", "token": "jwt_token_here" }
```

### Project Routes (`/api/projects`) — all Private (require `Authorization: Bearer <token>`)

| Method | Endpoint       | Description             |
|--------|----------------|--------------------------|
| POST   | `/`            | Create a project          |
| GET    | `/`            | Get all projects for user |
| GET    | `/:id`         | Get a single project      |
| PUT    | `/:id`         | Update a project          |
| DELETE | `/:id`         | Delete a project + its tasks |

**Create Project — Request body**
```json
{
  "name": "Website Redesign",
  "description": "Redesign the company website",
  "startDate": "2026-01-01",
  "endDate": "2026-02-15"
}
```

### Task Routes (`/api/tasks`) — all Private

| Method | Endpoint             | Description                       |
|--------|----------------------|------------------------------------|
| POST   | `/`                  | Create a task                       |
| GET    | `/`                  | Get all tasks for user              |
| GET    | `/?project=<id>`     | Get tasks filtered by project       |
| GET    | `/:id`               | Get a single task                   |
| PUT    | `/:id`               | Update a task (title/description/status) |
| DELETE | `/:id`               | Delete a task + its comments        |

**Create Task — Request body**
```json
{
  "title": "Design homepage mockup",
  "description": "Create wireframes in Figma",
  "status": "To Do",
  "project": "<projectId>"
}
```

### Comment Routes (`/api/comments`) — all Private

| Method | Endpoint         | Description                  |
|--------|------------------|-------------------------------|
| POST   | `/`              | Add a comment to a task        |
| GET    | `/:taskId`       | Get all comments for a task    |
| DELETE | `/:id`           | Delete a comment                |

**Add Comment — Request body**
```json
{ "text": "I've started on this, ETA Friday.", "task": "<taskId>" }
```

### Dashboard Route (`/api/dashboard`) — Private

| Method | Endpoint | Description                          |
|--------|----------|----------------------------------------|
| GET    | `/`      | Get stats: total/completed/pending tasks, total projects |

**Response**
```json
{
  "totalProjects": 3,
  "totalTasks": 12,
  "completedTasks": 5,
  "pendingTasks": 7,
  "inProgressTasks": 4,
  "todoTasks": 3,
  "projectReports": [
    {
      "_id": "<projectId>",
      "name": "E-Commerce Website",
      "totalTasks": 5,
      "completedTasks": 2,
      "completionPercent": 40
    }
  ]
}
```
`projectReports` gives a per-project breakdown (task count, completed count, completion %) used to power the "Project Reports" table on the Dashboard — this is the analytics/reporting feature.

### Auth Header for Protected Routes
All private routes require:
```
Authorization: Bearer <jwt_token>
```

---

## Deployment Guide

### Deploy Backend to Render

1. Push your code to a GitHub repository.
2. Go to [render.com](https://render.com) → **New +** → **Web Service**.
3. Connect your GitHub repo, select the `backend` folder as the root directory.
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables in Render's dashboard (from your `.env`):
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` (your Netlify URL, e.g. `https://your-app.netlify.app`)
   - `NODE_ENV=production`
6. Deploy. Render will give you a URL like `https://your-backend.onrender.com`.

### Deploy Frontend to Netlify

1. Push your code to GitHub (if not already).
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Connect your repo, set:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. Add Environment Variable:
   - `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy. Netlify will give you a URL like `https://your-app.netlify.app`.

### Final Step
Update the `CLIENT_URL` env variable on Render to match your live Netlify URL, then redeploy the backend so CORS allows requests from your frontend.

### MongoDB Atlas Setup (Quick Steps)
1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a Database User (username/password).
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so Render can connect.
4. Copy your connection string and paste it into `MONGO_URI` in your `.env`.

---

## Sample MongoDB Data

See `sample-data.md` in this package for ready-to-use sample documents for Users, Projects, Tasks, and Comments collections that you can insert manually or via MongoDB Compass to test the app quickly.

---

## Notes for Interviews

- **MVC pattern**: Models (schemas) → Controllers (logic) → Routes (endpoints) keeps the backend organized and easy to explain.
- **JWT flow**: On login/register, a signed token is returned and stored in `localStorage`. Axios attaches it to every request via an interceptor; the backend's `protect` middleware verifies it before allowing access to private routes.
- **Cascading deletes**: Deleting a project removes its tasks; deleting a task removes its comments — this keeps the database consistent.
- **Kanban drag-and-drop**: Implemented using native HTML5 drag events (`draggable`, `onDragStart`, `onDragOver`, `onDrop`) — no extra libraries needed, which keeps the bundle small and the logic easy to explain.
