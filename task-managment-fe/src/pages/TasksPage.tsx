import React, { useState } from 'react';
import type { Task, CreateTaskDto } from '../types/task.types';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import Modal from '../components/common/Modal';
import ConfirmModal from '../components/common/ConfirmModal';
import Button from '../components/common/Button';
import { IoAddCircleOutline } from 'react-icons/io5';

const TasksPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const { data: tasks, isLoading } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const handleOpenModal = () => {
    setSelectedTask(undefined);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(undefined);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: CreateTaskDto) => {
    if (selectedTask) {
      await updateTask.mutateAsync({ id: selectedTask._id, data });
    } else {
      await createTask.mutateAsync(data);
    }
    handleCloseModal();
  };

  const handleDeleteTask = (taskId: string) => {
    setTaskToDelete(taskId);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (taskToDelete) {
      await deleteTask.mutateAsync(taskToDelete);
      setTaskToDelete(null);
    }
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <h2 className="section-title">Tasks</h2>
        </div>
        <Button onClick={handleOpenModal} variant="primary" className="add-task-btn">
          <IoAddCircleOutline size={20} />
          <span>Add Task</span>
        </Button>
      </div>

      <TaskList
        tasks={tasks || []}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        isLoading={isLoading}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={selectedTask}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={createTask.isPending || updateTask.isPending}
        />
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        title=""
        message="Are you sure you want to delete this task?"
        confirmText="OK"
        cancelText="Cancel"
        variant="primary"
      />
    </div>
  );
};

export default TasksPage;
