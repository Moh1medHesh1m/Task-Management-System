import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdTask, MdPeople, MdSettings } from 'react-icons/md';

const Sidebar: React.FC = () => {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: MdDashboard },
    { path: '/tasks', label: 'Tasks', icon: MdTask },
    { path: '/users', label: 'Users', icon: MdPeople },
    { path: '/settings', label: 'Settings', icon: MdSettings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon className="sidebar-icon" size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
