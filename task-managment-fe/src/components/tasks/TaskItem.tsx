import React from 'react';
import type { Task } from '../../types/task.types';
import StatusBadge from '../common/StatusBadge';
import { FaUser } from 'react-icons/fa';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  return (
    <tr className="task-row">
      <td className="task-cell">
        <div className="task-title">{task.title}</div>
      </td>
      <td className="task-cell">
        <div className="task-description">{task.description}</div>
      </td>
      <td className="task-cell">
        <StatusBadge status={task.status} />
      </td>
      <td className="task-cell">
        {task.assignedTo ? (
          <div className="assigned-user">
            <div className="user-avatar">
              <FaUser size={14} />
            </div>
            <span className="user-name">{task.assignedTo.name}</span>
          </div>
        ) : (
          <span className="text-gray-400">Unassigned</span>
        )}
      </td>
      <td className="task-cell">
        <div className="task-actions">
          <button
            onClick={() => onEdit(task)}
            className="action-btn edit-btn"
            title="Edit"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="action-btn delete-btn"
            title="Delete"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default TaskItem;
