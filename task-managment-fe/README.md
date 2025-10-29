# Task Management Frontend

A modern, full-featured Task Management application built with React 18, TypeScript, and React Query.

## Features

- **JWT-based Authentication** - Secure login/register with token management
- **Task Management** - Full CRUD operations for tasks
- **User Assignment** - Assign tasks to team members
- **Real-time Updates** - React Query for optimistic updates and caching
- **Modern UI** - Clean, professional interface with responsive design
- **Protected Routes** - Secure routes with authentication guards
- **Toast Notifications** - User-friendly feedback for actions

## Tech Stack

- **React 18.3** - Latest React with hooks
- **TypeScript** - Type-safe development
- **React Query (TanStack Query)** - Server state management
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **Vite** - Fast build tool

## Project Structure

```
task-managment-fe/
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Sidebar, Header, Layout)
│   │   ├── tasks/           # Task-related components (TaskList, TaskItem, TaskForm)
│   │   ├── users/           # User components
│   │   ├── auth/            # Auth components
│   │   └── common/          # Reusable components (Button, StatusBadge, Modal)
│   ├── hooks/               # Custom React hooks (useAuth, useTasks, useUsers)
│   ├── services/            # API services (authService, taskService, userService)
│   ├── context/             # React Context (AuthContext)
│   ├── types/               # TypeScript types and interfaces
│   ├── utils/               # Utility functions (storage, constants)
│   ├── pages/               # Page components
│   ├── App.tsx              # Main App component with routing
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running at `http://localhost:3000`

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - The `.env` file is already set up with:
     ```
     VITE_API_BASE_URL=http://localhost:3000
     ```
   - Update if your backend runs on a different URL

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## API Integration

The frontend connects to the NestJS backend with the following endpoints:

### Authentication (Public)
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Users (Protected)
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Tasks (Protected)
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get task by ID
- `GET /tasks/my-tasks` - Get tasks assigned to current user
- `GET /tasks/created-by-me` - Get tasks created by current user
- `POST /tasks` - Create task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Features Explained

### Authentication Flow

1. User registers or logs in
2. JWT token is stored in localStorage
3. Token is automatically attached to all API requests via Axios interceptor
4. If token expires (401 response), user is redirected to login
5. Logout clears token and redirects to login

### Task Management

- **Create Task**: Click "Add Task" button, fill form, assign to user
- **Edit Task**: Click edit icon on any task
- **Delete Task**: Click delete icon (with confirmation)
- **Status Updates**: Change task status (Pending, In Progress, Done)
- **User Assignment**: Assign/reassign tasks to team members

### Pages

- **Login/Register** - Public authentication pages
- **Dashboard** - Overview with statistics and recent tasks
- **Tasks** - Main page with task table and CRUD operations
- **Users** - View all team members
- **Settings** - User profile and settings

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

### Code Quality

- TypeScript for type safety
- Clean component architecture
- Custom hooks for reusable logic
- Separation of concerns (services, components, hooks)
- Responsive design
- Error handling with try-catch
- Loading states and empty states

## Styling

The application uses custom CSS with CSS variables for theming:

- Modern, clean design
- Consistent spacing and colors
- Hover effects and transitions
- Responsive layout
- Color-coded status badges
- Professional UI matching modern standards

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Connection Issues

If you see connection errors:
1. Ensure backend is running at `http://localhost:3000`
2. Check `.env` file has correct `VITE_API_BASE_URL`
3. Check browser console for CORS errors

### Authentication Issues

If login doesn't work:
1. Check network tab for API responses
2. Clear localStorage and try again
3. Verify backend JWT configuration matches

## License

This project is part of a coding challenge.
