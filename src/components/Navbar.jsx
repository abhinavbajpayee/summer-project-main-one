import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ title }) {
  const { user } = useAuth();
  return (
    <div className="topbar">
      <h2 className="topbar-title">{title}</h2>
      <div className="topbar-right">
        <span className="topbar-badge">
          {user?.dept} · {user?.role?.toUpperCase()}
        </span>
        <span style={{ fontSize: 14, color: 'var(--juit-muted)', fontWeight: 600 }}>
          {user?.name}
        </span>
      </div>
    </div>
  );
}