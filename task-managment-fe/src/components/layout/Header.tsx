import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { IoLogOutOutline } from 'react-icons/io5';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Task Management</h1>

        <div className="header-user">
          <div className="user-info">
            <p className="user-name">{user?.name}</p>
            <p className="user-email">{user?.email}</p>
          </div>
          <button onClick={logout} className="logout-btn" title="Logout">
            <IoLogOutOutline size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
