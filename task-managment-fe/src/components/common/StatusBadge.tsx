import React from 'react';
import type { TaskStatus } from '../../types/task.types';
import { TaskStatus as TaskStatusEnum } from '../../types/task.types';

interface StatusBadgeProps {
  status: TaskStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case TaskStatusEnum.PENDING:
        return 'status-badge-pending';
      case TaskStatusEnum.IN_PROGRESS:
        return 'status-badge-in-progress';
      case TaskStatusEnum.DONE:
        return 'status-badge-done';
      default:
        return 'status-badge-default';
    }
  };

  return (
    <span className={`status-badge ${getStatusClass()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
