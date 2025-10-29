import * as yup from 'yup';

// Task validation schema
export const taskSchema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must not exceed 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must not exceed 500 characters'),
  status: yup
    .string()
    .required('Status is required')
    .oneOf(['Pending', 'In Progress', 'Done'] as const, 'Invalid status'),
  assignedTo: yup
    .string()
    .optional()
    .default(''),
});

// Type export for task form
export type TaskFormData = {
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Done';
  assignedTo?: string;
};
