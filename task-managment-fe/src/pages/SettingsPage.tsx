import React from 'react';
import { useAuth } from '../hooks/useAuth';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h2 className="settings-section-title">Profile Information</h2>
          <div className="settings-content">
            <div className="settings-item">
              <label className="settings-label">Name</label>
              <p className="settings-value">{user?.name}</p>
            </div>
            <div className="settings-item">
              <label className="settings-label">Email</label>
              <p className="settings-value">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Application Settings</h2>
          <div className="settings-content">
            <p className="text-gray-500">Settings options coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
