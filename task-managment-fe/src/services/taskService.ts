import api from './api';
import type { Task, CreateTaskDto, UpdateTaskDto } from '../types/task.types';
import { API_ENDPOINTS } from '../utils/constants';

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>(API_ENDPOINTS.TASKS);
    return response.data;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(API_ENDPOINTS.TASK_BY_ID(id));
    return response.data;
  },

  getMyTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>(API_ENDPOINTS.MY_TASKS);
    return response.data;
  },

  getCreatedByMe: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>(API_ENDPOINTS.CREATED_BY_ME);
    return response.data;
  },

  createTask: async (data: CreateTaskDto): Promise<Task> => {
    const response = await api.post<Task>(API_ENDPOINTS.TASKS, data);
    return response.data;
  },

  updateTask: async (id: string, data: UpdateTaskDto): Promise<Task> => {
    const response = await api.patch<Task>(API_ENDPOINTS.TASK_BY_ID(id), data);
    return response.data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.TASK_BY_ID(id));
  },
};
