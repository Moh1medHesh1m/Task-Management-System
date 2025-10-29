# Task Management API

A full-stack Team Task Management API built with NestJS, MongoDB, JWT authentication, and comprehensive logging.

## Features

- **User Authentication**: JWT-based authentication with register and login endpoints
- **Task Management**: Full CRUD operations for tasks
- **Task Assignment**: Assign tasks to team members
- **Repository Pattern**: Clean architecture with repository pattern
- **Validation**: Automatic request validation using class-validator
- **Logging**: Structured logging with Winston
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Error Handling**: Global exception filter with detailed error responses
- **MongoDB**: Database with Mongoose ODM

## Tech Stack

- **Framework**: NestJS 10.x
- **Database**: MongoDB with Mongoose
- **Authentication**: Passport JWT
- **Validation**: class-validator & class-transformer
- **Logging**: Winston
- **Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ or 20+
- MongoDB (local or cloud instance)
- Yarn package manager

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd task-managment-api
```

2. **Install dependencies**
```bash
yarn install
```

3. **Configure environment variables**

Create a `.env` file in the root directory (use `.env.example` as reference):

```env
# Application
PORT=3000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/task-management

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d
```

4. **Start MongoDB** (if running locally)
```bash
mongod
```

## Running the Application

```bash
# Development mode with hot reload
yarn start:dev

# Production mode
yarn build
yarn start:prod

# Debug mode
yarn start:debug
```

The application will be running at:
- **API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api

## API Endpoints

### Authentication

#### Register
- **POST** `/auth/register`
- **Body**:
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123"
}
```
- **Response**: `{ accessToken, user }`

#### Login
- **POST** `/auth/login`
- **Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response**: `{ accessToken, user }`

### Users (Protected)

All user endpoints require JWT authentication via `Authorization: Bearer <token>` header.

- **GET** `/users` - Get all users
- **GET** `/users/:id` - Get user by ID
- **POST** `/users` - Create a new user
- **PATCH** `/users/:id` - Update user
- **DELETE** `/users/:id` - Delete user

### Tasks (Protected)

All task endpoints require JWT authentication.

- **GET** `/tasks` - Get all tasks
- **GET** `/tasks/:id` - Get task by ID
- **GET** `/tasks/my-tasks` - Get tasks assigned to current user
- **GET** `/tasks/created-by-me` - Get tasks created by current user
- **POST** `/tasks` - Create a new task
- **PATCH** `/tasks/:id` - Update task
- **DELETE** `/tasks/:id` - Delete task

#### Create Task Example
```json
{
  "title": "Design Homepage",
  "description": "Create the layout for the homepage",
  "status": "Pending",
  "assignedTo": "507f1f77bcf86cd799439011"
}
```

#### Task Status Values
- `Pending`
- `In Progress`
- `Done`

## API Response Format

### Success Response
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Design Homepage",
  "description": "Create the layout for the homepage",
  "status": "Pending",
  "assignedTo": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Alice",
    "email": "alice@example.com"
  },
  "createdBy": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Bob",
    "email": "bob@example.com"
  },
  "createdAt": "2025-01-20T10:00:00.000Z",
  "updatedAt": "2025-01-20T10:00:00.000Z"
}
```

### Error Response
```json
{
  "statusCode": 404,
  "timestamp": "2025-01-20T10:00:00.000Z",
  "path": "/tasks/invalid-id",
  "method": "GET",
  "message": "Task with ID invalid-id not found"
}
```

## Project Structure

```
src/
├── auth/                      # Authentication module
│   ├── dto/                   # DTOs for auth
│   ├── guards/                # JWT & Local auth guards
│   ├── strategies/            # Passport strategies
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/                     # Users module
│   ├── dto/                   # DTOs for users
│   ├── repositories/          # User repository
│   ├── schemas/               # User Mongoose schema
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── tasks/                     # Tasks module
│   ├── dto/                   # DTOs for tasks
│   ├── repositories/          # Task repository
│   ├── schemas/               # Task Mongoose schema
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
├── common/                    # Common utilities
│   ├── decorators/            # Custom decorators
│   └── filters/               # Exception filters
├── config/                    # Configuration files
│   ├── configuration.ts
│   └── configuration.schema.ts
├── app.module.ts
└── main.ts
```

## Architecture

This project follows a **modular architecture** with:

- **Repository Pattern**: Separation of data access logic
- **Service Layer**: Business logic implementation
- **Controller Layer**: HTTP request handling
- **DTO Validation**: Input validation using decorators
- **Global Exception Handling**: Consistent error responses
- **JWT Authentication**: Secure token-based auth

## Testing

```bash
# Unit tests
yarn test

# E2E tests
yarn test:e2e

# Test coverage
yarn test:cov
```

## Logging

Logs are stored in the `logs/` directory:
- `error.log` - Error level logs
- `combined.log` - All logs

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days (configurable)
- Input validation on all endpoints
- CORS enabled for cross-origin requests

## License

This project is [MIT licensed](LICENSE).
