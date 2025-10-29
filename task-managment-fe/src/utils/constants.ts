export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',

  // Users
  USERS: '/users',
  USER_BY_ID: (id: string) => `/users/${id}`,

  // Tasks
  TASKS: '/tasks',
  TASK_BY_ID: (id: string) => `/tasks/${id}`,
  MY_TASKS: '/tasks/my-tasks',
  CREATED_BY_ME: '/tasks/created-by-me',
};

export const QUERY_KEYS = {
  TASKS: 'tasks',
  USERS: 'users',
  USER: 'user',
  MY_TASKS: 'my-tasks',
  CREATED_TASKS: 'created-tasks',
};
