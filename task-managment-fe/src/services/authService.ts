import api from './api';
import type { LoginDto, RegisterDto, AuthResponse } from '../types/auth.types';
import { API_ENDPOINTS } from '../utils/constants';

export const authService = {
  login: async (credentials: LoginDto): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.LOGIN, credentials);
    return response.data;
  },

  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.REGISTER, data);
    return response.data;
  },
};
