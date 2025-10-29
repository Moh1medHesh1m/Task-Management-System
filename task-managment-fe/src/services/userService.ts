import api from './api';
import type { User, CreateUserDto, UpdateUserDto } from '../types/user.types';
import { API_ENDPOINTS } from '../utils/constants';

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>(API_ENDPOINTS.USERS);
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await api.get<User>(API_ENDPOINTS.USER_BY_ID(id));
    return response.data;
  },

  createUser: async (data: CreateUserDto): Promise<User> => {
    const response = await api.post<User>(API_ENDPOINTS.USERS, data);
    return response.data;
  },

  updateUser: async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await api.patch<User>(API_ENDPOINTS.USER_BY_ID(id), data);
    return response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.USER_BY_ID(id));
  },
};
