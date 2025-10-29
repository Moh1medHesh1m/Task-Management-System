import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { useUsers } from '../hooks/useUsers';
import { TaskStatus } from '../types/task.types';
import { MdTask, MdPeople, MdCheckCircle, MdPending } from 'react-icons/md';

const DashboardPage: React.FC = () => {
  const { data: tasks } = useTasks();
  const { data: users } = useUsers();

  const totalTasks = tasks?.length || 0;
  const pendingTasks = tasks?.filter((t) => t.status === TaskStatus.PENDING).length || 0;
  const inProgressTasks = tasks?.filter((t) => t.status === TaskStatus.IN_PROGRESS).length || 0;
  const completedTasks = tasks?.filter((t) => t.status === TaskStatus.DONE).length || 0;
  const totalUsers = users?.length || 0;

  const stats = [
    {
      icon: MdTask,
      label: 'Total Tasks',
      value: totalTasks,
      color: 'blue',
    },
    {
      icon: MdPending,
      label: 'Pending',
      value: pendingTasks,
      color: 'yellow',
    },
    {
      icon: MdTask,
      label: 'In Progress',
      value: inProgressTasks,
      color: 'blue',
    },
    {
      icon: MdCheckCircle,
      label: 'Completed',
      value: completedTasks,
      color: 'green',
    },
    {
      icon: MdPeople,
      label: 'Total Users',
      value: totalUsers,
      color: 'purple',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Overview of your tasks and team</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card stat-${stat.color}`}>
              <div className="stat-icon">
                <Icon size={32} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-section">
        <h2 className="section-title">Recent Tasks</h2>
        <div className="recent-tasks">
          {tasks?.slice(0, 5).map((task) => (
            <div key={task._id} className="recent-task-item">
              <div>
                <h3 className="recent-task-title">{task.title}</h3>
                <p className="recent-task-description">{task.description}</p>
              </div>
              <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
