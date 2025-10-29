import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import type { Task, CreateTaskDto } from '../../types/task.types';
import { TaskStatus as TaskStatusEnum } from '../../types/task.types';
import { useUsers } from '../../hooks/useUsers';
import Button from '../common/Button';
import { taskSchema } from '../../utils/validationSchemas';
import type { TaskFormData } from '../../utils/validationSchemas';

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: CreateTaskDto) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const { data: users, isLoading: usersLoading } = useUsers();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(taskSchema) as any,
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      status: task?.status || TaskStatusEnum.PENDING,
      assignedTo: task?.assignedTo?._id || '',
    },
  });

  // Reset form when task changes (for edit mode)
  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description,
        status: task.status,
        assignedTo: task.assignedTo?._id || '',
      });
    }
  }, [task, reset]);

  const handleFormSubmit = (data: TaskFormData) => {
    onSubmit({
      title: data.title,
      description: data.description,
      status: data.status,
      assignedTo: data.assignedTo || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="task-form">
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title
        </label>
        <input
          type="text"
          id="title"
          {...register('title')}
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="Enter task title"
        />
        {errors.title && (
          <p className="error-message">{errors.title.message}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          {...register('description')}
          className={`form-input ${errors.description ? 'error' : ''}`}
          placeholder="Enter task description"
          rows={4}
        />
        {errors.description && (
          <p className="error-message">{errors.description.message}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="status" className="form-label">
          Status
        </label>
        <select
          id="status"
          {...register('status')}
          className={`form-input ${errors.status ? 'error' : ''}`}
        >
          <option value={TaskStatusEnum.PENDING}>{TaskStatusEnum.PENDING}</option>
          <option value={TaskStatusEnum.IN_PROGRESS}>{TaskStatusEnum.IN_PROGRESS}</option>
          <option value={TaskStatusEnum.DONE}>{TaskStatusEnum.DONE}</option>
        </select>
        {errors.status && (
          <p className="error-message">{errors.status.message}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="assignedTo" className="form-label">
          Assign To
        </label>
        <select
          id="assignedTo"
          {...register('assignedTo')}
          className={`form-input ${errors.assignedTo ? 'error' : ''}`}
          disabled={usersLoading}
        >
          <option value="">Select a user</option>
          {users?.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>
        {errors.assignedTo && (
          <p className="error-message">{errors.assignedTo.message}</p>
        )}
      </div>

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
