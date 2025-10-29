# Task Management System

![Project Logo](./docs/images/logo.png)

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

> A modern, full-stack task management application built with NestJS, React 19, and MongoDB. Manage your team's tasks efficiently with real-time updates, user assignments, and intuitive UI.

---

## Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Docker Deployment](#docker-deployment)
- [Development Guide](#development-guide)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The **Task Management System** is a comprehensive full-stack application designed to help teams collaborate and manage tasks effectively. Built with modern technologies and best practices, it provides a seamless experience for creating, assigning, tracking, and completing tasks.

### Key Highlights

- **Secure Authentication**: JWT-based authentication with encrypted passwords
- **Real-time Updates**: Automatic UI updates using React Query
- **User Assignment**: Assign tasks to team members with visual indicators
- **Status Tracking**: Track task progress with color-coded status badges
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dockerized**: Easy deployment with Docker Compose
- **Type-Safe**: Full TypeScript support on both frontend and backend

---

## Technology Stack


### Backend
- **[NestJS](https://nestjs.com/)** 10.x - Progressive Node.js framework
- **[MongoDB](https://www.mongodb.com/)** 7.x - NoSQL database
- **[Mongoose](https://mongoosejs.com/)** 8.19 - MongoDB ODM
- **[Passport.js](http://www.passportjs.org/)** - Authentication middleware
- **[JWT](https://jwt.io/)** - JSON Web Tokens for secure authentication
- **[bcrypt](https://www.npmjs.com/package/bcrypt)** - Password hashing
- **[Winston](https://github.com/winstonjs/winston)** - Production-grade logging
- **[Swagger](https://swagger.io/)** - API documentation
- **[TypeScript](https://www.typescriptlang.org/)** 5.1 - Static typing

### Frontend
- **[React](https://react.dev/)** 19.1 - UI library (latest version)
- **[TypeScript](https://www.typescriptlang.org/)** 5.9 - Static typing
- **[Vite](https://vitejs.dev/)** 7.1 - Modern build tool
- **[React Router](https://reactrouter.com/)** 6.30 - Client-side routing
- **[TanStack Query](https://tanstack.com/query)** 5.90 - Server state management
- **[React Hook Form](https://react-hook-form.com/)** 7.65 - Form management
- **[Yup](https://github.com/jquense/yup)** 1.7 - Schema validation
- **[Axios](https://axios-http.com/)** 1.13 - HTTP client
- **[React Hot Toast](https://react-hot-toast.com/)** - Toast notifications
- **[React Icons](https://react-icons.github.io/react-icons/)** - Icon library

### DevOps & Tools
- **[Docker](https://www.docker.com/)** - Containerization
- **[Docker Compose](https://docs.docker.com/compose/)** - Multi-container orchestration
- **[Nginx](https://www.nginx.com/)** - Web server for frontend
- **[ESLint](https://eslint.org/)** - Code linting
- **[Yarn](https://yarnpkg.com/)** - Package manager (backend)
- **[npm](https://www.npmjs.com/)** - Package manager (frontend)

---

## System Architecture

### High-Level Architecture


The application follows a **three-tier architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT TIER                         │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │        React 19 Frontend (Vite + TypeScript)          │  │
│  │                                                         │  │
│  │  • React Router (SPA routing)                          │  │
│  │  • React Query (Server state)                          │  │
│  │  • Context API (Auth state)                            │  │
│  │  • Axios (HTTP client with interceptors)              │  │
│  └───────────────────────────────────────────────────────┘  │
│                            ↓                                  │
│                      Nginx (Port 80)                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
                   REST API / JWT Token
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION TIER                        │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │        NestJS Backend (Port 3000)                      │  │
│  │                                                         │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  │  │
│  │  │  Auth       │  │   Tasks      │  │   Users      │  │  │
│  │  │  Module     │  │   Module     │  │   Module     │  │  │
│  │  └─────────────┘  └─────────────┘  └──────────────┘  │  │
│  │         ↓                ↓                  ↓          │  │
│  │  ┌──────────────────────────────────────────────────┐ │  │
│  │  │        Repository Pattern (Data Access)          │ │  │
│  │  └──────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
                   Mongoose ODM
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                         DATA TIER                            │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              MongoDB Database (Port 27017)             │  │
│  │                                                         │  │
│  │  Collections:                                          │  │
│  │  • users (Authentication & Profiles)                   │  │
│  │  • tasks (Task Data with References)                   │  │
│  │                                                         │  │
│  │  Persistent Volume: mongodb_data                       │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Component Interaction Diagram



### Authentication Flow


**Authentication Process:**

1. **User Login**
   - User submits credentials (email + password)
   - Frontend sends POST request to `/auth/login`

2. **Backend Validation**
   - NestJS validates credentials using Passport Local Strategy
   - Compares password hash using bcrypt
   - Generates JWT token (7-day expiration)

3. **Token Storage**
   - Frontend stores JWT in localStorage
   - Axios interceptor attaches token to all subsequent requests

4. **Protected Routes**
   - Backend validates JWT using Passport JWT Strategy
   - Extracts user info from token payload
   - Grants/denies access based on token validity

5. **Auto-Logout**
   - Frontend intercepts 401 responses
   - Clears localStorage and redirects to login

### Data Flow Pattern

![Data Flow](./docs/images/data-flow-diagram.png)

**Example: Creating a New Task**

```
User Action → Form Validation → API Call → Authentication →
Business Logic → Database Write → Response → Cache Update → UI Re-render
```

1. User fills out task creation form
2. Yup validates form data on frontend
3. React Hook Form handles submission
4. Custom hook (`useCreateTask`) triggers
5. Axios service sends POST to `/tasks` with JWT header
6. NestJS JwtAuthGuard validates token
7. Validates DTO using class-validator
8. Service layer processes business logic
9. Repository saves to MongoDB via Mongoose
10. Response includes populated user references
11. React Query updates cache
12. Toast notification displays success
13. UI automatically re-renders with new task

### Docker Architecture


**Three-Container Setup:**

```
┌────────────────────────────────────────────────────────────┐
│                  Docker Compose Network                     │
│               (task-management-network)                     │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌─────────────┐  │
│  │   Frontend   │    │   Backend    │    │  MongoDB    │  │
│  │              │    │              │    │             │  │
│  │  Nginx:80    │───▶│  NestJS:3000 │───▶│  Mongo:     │  │
│  │              │    │              │    │  27017      │  │
│  │  React SPA   │    │  REST API    │    │             │  │
│  │  (Static)    │    │  + JWT Auth  │    │  Volume:    │  │
│  │              │    │              │    │  mongodb_   │  │
│  │  Multi-stage │    │  Multi-stage │    │  data       │  │
│  │  Build       │    │  Build       │    │             │  │
│  └──────────────┘    └──────────────┘    └─────────────┘  │
└────────────────────────────────────────────────────────────┘
```

---

## Features

### 1. User Authentication & Authorization


- Secure registration with password hashing
- JWT-based authentication
- Protected routes and API endpoints
- Automatic token refresh handling
- Session persistence across page reloads

### 2. Task Management


**Create & Edit Tasks**
- Intuitive modal-based forms
- Form validation with real-time feedback
- Rich text descriptions
- User assignment dropdown


**Task Features:**
- Title and description
- Status tracking (Pending, In Progress, Done)
- User assignment
- Created by tracking
- Timestamps (created/updated)

### 3. Status Tracking


Color-coded status badges:
- **Pending** - Yellow badge
- **In Progress** - Blue badge
- **Done** - Green badge

### 4. Team Collaboration


- View all team members
- See user profiles
- Task assignment to team members
- Visual user avatars

### 5. Interactive Notifications

- Custom confirmation modals (no browser alerts)
- Toast notifications for success/error states
- Loading indicators during async operations

### 6. Responsive Dashboard

- Task statistics overview
- Recent tasks display
- Quick actions
- Intuitive navigation

---

## Getting Started

### Prerequisites

**Option 1: Using Docker (Recommended)**
- [Docker](https://www.docker.com/get-started) (v20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2.0+)

**Option 2: Local Development**
- [Node.js](https://nodejs.org/) (v18.20+)
- [MongoDB](https://www.mongodb.com/try/download/community) (v7.0+)
- [Yarn](https://yarnpkg.com/) (for backend)
- [npm](https://www.npmjs.com/) (for frontend)

### Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd syslimit
   ```

2. **Configure environment variables**

   Create `.env` file in `task-managment-api/`:
   ```env
   NODE_ENV=production
   PORT=3000
   MONGODB_URI=mongodb://admin:admin123@mongodb:27017/task-management?authSource=admin
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRATION=7d
   ```

   Create `.env` file in `task-managment-fe/`:
   ```env
   VITE_API_BASE_URL=http://localhost:3000
   ```

3. **Start all services**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost (port 80)
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api
   - MongoDB: localhost:27017

5. **Stop services**
   ```bash
   docker-compose down
   ```

   To remove volumes as well:
   ```bash
   docker-compose down -v
   ```

### Local Development Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd task-managment-api
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Configure environment**

   Create `.env` file:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/task-management
   JWT_SECRET=your-secret-key
   JWT_EXPIRATION=7d
   ```

4. **Start MongoDB** (if not using Docker)
   ```bash
   mongod --dbpath=/path/to/data
   ```

5. **Run backend**
   ```bash
   # Development mode with hot reload
   yarn start:dev

   # Production mode
   yarn build
   yarn start:prod
   ```

6. **Access API Documentation**
   - Swagger UI: http://localhost:3000/api

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd task-managment-fe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**

   Create `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:3000
   ```

4. **Run frontend**
   ```bash
   # Development mode with hot reload
   npm run dev

   # Production build
   npm run build
   npm run preview
   ```

5. **Access application**
   - Development: http://localhost:5173
   - Production preview: http://localhost:4173

---

## Project Structure

### Backend Structure (`task-managment-api/`)

```
src/
├── auth/                          # Authentication module
│   ├── dto/                       # Data Transfer Objects
│   │   ├── login.dto.ts
│   │   └── register.dto.ts
│   ├── guards/                    # Route guards
│   │   ├── jwt-auth.guard.ts
│   │   └── local-auth.guard.ts
│   ├── strategies/                # Passport strategies
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/                         # User management module
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── repositories/              # Repository pattern
│   │   ├── user.repository.ts
│   │   └── user.repository.interface.ts
│   ├── schemas/
│   │   └── user.schema.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── tasks/                         # Task management module
│   ├── dto/
│   │   ├── create-task.dto.ts
│   │   └── update-task.dto.ts
│   ├── repositories/
│   │   ├── task.repository.ts
│   │   └── task.repository.interface.ts
│   ├── schemas/
│   │   └── task.schema.ts
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
├── common/                        # Shared resources
│   ├── decorators/
│   │   └── public.decorator.ts
│   └── filters/
│       └── http-exception.filter.ts
├── config/                        # Configuration
│   ├── configuration.ts
│   └── configuration.schema.ts
├── database/                      # Database module
│   └── database.module.ts
├── app.module.ts                  # Root module
└── main.ts                        # Application entry point
```

### Frontend Structure (`task-managment-fe/`)

```
src/
├── components/
│   ├── layout/                    # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Layout.tsx
│   ├── tasks/                     # Task components
│   │   ├── TaskList.tsx
│   │   ├── TaskItem.tsx
│   │   └── TaskForm.tsx
│   ├── users/                     # User components
│   │   └── UserCard.tsx
│   ├── auth/                      # Auth components
│   │   └── LoginForm.tsx
│   └── common/                    # Reusable components
│       ├── Button.tsx
│       ├── StatusBadge.tsx
│       ├── Modal.tsx
│       ├── ConfirmModal.tsx
│       └── ProtectedRoute.tsx
├── pages/                         # Page components
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   ├── TasksPage.tsx
│   ├── UsersPage.tsx
│   └── SettingsPage.tsx
├── hooks/                         # Custom React hooks
│   ├── useAuth.ts
│   ├── useTasks.ts
│   └── useUsers.ts
├── services/                      # API service layer
│   ├── api.ts                     # Axios instance
│   ├── authService.ts
│   ├── taskService.ts
│   └── userService.ts
├── context/                       # React Context
│   └── AuthContext.tsx
├── types/                         # TypeScript definitions
│   ├── auth.types.ts
│   ├── task.types.ts
│   └── user.types.ts
├── utils/                         # Utility functions
│   ├── constants.ts
│   ├── storage.ts
│   └── validationSchemas/
│       ├── auth.schema.ts
│       ├── task.schema.ts
│       └── index.ts
├── App.tsx                        # Root component
├── main.tsx                       # Entry point
└── index.css                      # Global styles
```

---

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 201 Created
{
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Task Endpoints (Protected)

All task endpoints require JWT authentication via `Authorization: Bearer <token>` header.

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "...",
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "status": "In Progress",
    "assignedTo": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdBy": {
      "_id": "...",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T14:20:00.000Z"
  }
]
```

#### Create Task
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New task",
  "description": "Task description here",
  "status": "Pending",
  "assignedTo": "user-id-here"
}

Response: 201 Created
{
  "_id": "...",
  "title": "New task",
  "description": "Task description here",
  "status": "Pending",
  "assignedTo": { ... },
  "createdBy": { ... },
  "createdAt": "...",
  "updatedAt": "..."
}
```

#### Update Task
```http
PATCH /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "Done"
}

Response: 200 OK
{
  "_id": "...",
  "title": "Task title",
  "status": "Done",
  ...
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Task deleted successfully"
}
```

#### Get My Tasks (Assigned to me)
```http
GET /tasks/my-tasks
Authorization: Bearer <token>

Response: 200 OK
[...]
```

#### Get Created Tasks (Created by me)
```http
GET /tasks/created-by-me
Authorization: Bearer <token>

Response: 200 OK
[...]
```

### User Endpoints (Protected)

#### Get All Users
```http
GET /users
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### Interactive API Documentation

Access the full interactive Swagger documentation at:
- **Local**: http://localhost:3000/api
- **Docker**: http://localhost:3000/api

Swagger UI provides:
- Complete endpoint listing
- Request/response schemas
- Try-it-out functionality
- Authentication support

---

## Docker Deployment

### Docker Compose Configuration

The project uses Docker Compose to orchestrate three services:

1. **MongoDB** (Database)
   - Image: `mongo:7`
   - Port: `27017`
   - Volume: `mongodb_data` (persistent)
   - Authentication: admin/admin123

2. **Backend** (NestJS API)
   - Built from: `./task-managment-api/Dockerfile`
   - Port: `3000`
   - Depends on: MongoDB
   - Multi-stage build for optimization

3. **Frontend** (React + Nginx)
   - Built from: `./task-managment-fe/Dockerfile`
   - Port: `80`
   - Depends on: Backend
   - Nginx serves static files with compression

### Docker Commands

```bash
# Build and start all services
docker-compose up --build

# Start in background (detached mode)
docker-compose up -d

# View logs from all services
docker-compose logs -f

# View logs from specific service
docker-compose logs -f backend

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild specific service
docker-compose build backend

# Restart specific service
docker-compose restart frontend

# Execute command in running container
docker-compose exec backend sh
docker-compose exec mongodb mongosh
```

### Production Deployment Considerations

**Environment Variables:**
- Use strong JWT secrets in production
- Configure proper MongoDB credentials
- Set NODE_ENV=production
- Configure CORS appropriately

**Security:**
- Use environment variable files (`.env`) not committed to git
- Enable HTTPS with SSL certificates
- Use Docker secrets for sensitive data
- Implement rate limiting
- Enable MongoDB authentication

**Performance:**
- Use MongoDB replica sets for high availability
- Implement Redis caching layer
- Configure Nginx caching
- Enable Gzip compression
- Optimize Docker image sizes

**Monitoring:**
- Integrate logging aggregation (ELK stack)
- Set up health checks
- Monitor container metrics
- Configure alerts

---

## Development Guide

### Running Backend Tests
```bash
cd task-managment-api

# Unit tests
yarn test

# E2E tests
yarn test:e2e

# Test coverage
yarn test:cov
```

### Running Frontend Tests
```bash
cd task-managment-fe

# Run tests
npm test

# Coverage
npm run test:coverage
```

### Code Style

**Backend (NestJS):**
- Uses ESLint + Prettier
- Run linter: `yarn lint`
- Format code: `yarn format`

**Frontend (React):**
- Uses ESLint
- Run linter: `npm run lint`

### Environment Variables

**Backend (`task-managment-api/.env`):**
```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRATION=7d
LOG_LEVEL=debug
```

**Frontend (`task-managment-fe/.env`):**
```env
VITE_API_BASE_URL=http://localhost:3000
```

### Database Management

**Connect to MongoDB:**
```bash
# Using Docker
docker-compose exec mongodb mongosh -u admin -p admin123

# Local
mongosh mongodb://localhost:27017/task-management
```

**Common MongoDB Commands:**
```javascript
// Show databases
show dbs

// Use task-management database
use task-management

// Show collections
show collections

// Query users
db.users.find().pretty()

// Query tasks
db.tasks.find().pretty()

// Count documents
db.tasks.countDocuments()

// Drop collection (careful!)
db.tasks.drop()
```

### Troubleshooting

**Port Conflicts:**
- Backend: Change `PORT` in backend `.env`
- Frontend: Change port in `vite.config.ts`
- MongoDB: Change port mapping in `docker-compose.yml`

**MongoDB Connection Issues:**
- Ensure MongoDB is running
- Check MONGODB_URI in `.env`
- Verify network connectivity
- Check Docker network: `docker network ls`

**Build Errors:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Docker cache: `docker-compose down -v && docker-compose build --no-cache`
- Check Node version compatibility

---

## Contributing

We welcome contributions! Please follow these guidelines:

### Getting Started
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Standards
- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

### Pull Request Process
1. Update README.md with details of changes if needed
2. Update the CHANGELOG.md with a note describing your changes
3. The PR will be merged once approved by maintainers

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [NestJS](https://nestjs.com/) for the amazing backend framework
- [React](https://react.dev/) team for React 19
- [TanStack Query](https://tanstack.com/query) for powerful server state management
- [MongoDB](https://www.mongodb.com/) for the flexible database
- All open-source contributors who made this possible

---

## Contact & Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Documentation**: [Wiki](https://github.com/your-repo/wiki)
- **Email**: support@example.com

---

**Built with ❤️ Mohamed Hesham**
