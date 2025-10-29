import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService } from '../services/taskService';
import type { CreateTaskDto, UpdateTaskDto } from '../types/task.types';
import { QUERY_KEYS } from '../utils/constants';
import toast from 'react-hot-toast';

export const useTasks = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.TASKS],
    queryFn: taskService.getAllTasks,
  });
};

export const useMyTasks = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.MY_TASKS],
    queryFn: taskService.getMyTasks,
  });
};

export const useCreatedTasks = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.CREATED_TASKS],
    queryFn: taskService.getCreatedByMe,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTaskDto) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CREATED_TASKS] });
      toast.success('Task created successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create task';
      toast.error(message);
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskDto }) =>
      taskService.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MY_TASKS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CREATED_TASKS] });
      toast.success('Task updated successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update task';
      toast.error(message);
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MY_TASKS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CREATED_TASKS] });
      toast.success('Task deleted successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete task';
      toast.error(message);
    },
  });
};
