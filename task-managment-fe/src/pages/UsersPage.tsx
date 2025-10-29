import React from 'react';
import { useUsers } from '../hooks/useUsers';
import { FaUser } from 'react-icons/fa';

const UsersPage: React.FC = () => {
  const { data: users, isLoading } = useUsers();

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Users</h1>
      </div>

      <div className="users-grid">
        {users?.map((user) => (
          <div key={user._id} className="user-card">
            <div className="user-card-avatar">
              <FaUser size={32} />
            </div>
            <div className="user-card-info">
              <h3 className="user-card-name">{user.name}</h3>
              <p className="user-card-email">{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
