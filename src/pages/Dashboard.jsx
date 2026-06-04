import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth, ROLES } from '../context/AuthContext';
import { COURSES, FACULTY, ROOMS, SAMPLE_TIMETABLE } from '../utils/data';

export default function Dashboard({ onNavigate }) {
  const { user } = useAuth();

  const recentActivity = [
    { action: 'Timetable generated', detail: 'CSE Sem 5 Section A', time: '2 hours ago', type: 'success' },
    { action: 'Conflict detected', detail: 'Dr. Gupta double-booked on Tuesday 10:00', time: '3 hours ago', type: 'warning' },
    { action: 'Room added', detail: 'CS Lab 3 added to Room Registry', time: '1 day ago', type: 'blue' },
    { action: 'Faculty availability updated', detail: 'Dr. Sharma marked unavailable Saturday', time: '2 days ago', type: 'gray' },
  ];

  const typeColor = { success: 'badge-green', warning: 'badge-amber', blue: 'badge-blue', gray: 'badge-gray' };

  return (
    <>
      <Navbar title="Dashboard" />
      <div className="page">
        {/* Welcome banner */}
        <div style={{
          background: 'linear-gradient(120deg, var(--juit-blue-dark) 0%, var(--juit-blue-light) 100%)',
          borderRadius: 12, padding: '24px 28px', marginBottom: 24, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div>
            <h2 style={{ fontSize: 22, color: '#fff', marginBottom: 4 }}>Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
            <p style={{ opacity: 0.8, fontSize: 14 }}>
              {user?.role === ROLES.ADMIN
                ? 'Manage courses, faculty, rooms and generate conflict-free timetables.'
                : user?.role === ROLES.FACULTY
                ? 'View your teaching schedule and upcoming classes.'
                : `${user?.dept} · Semester ${user?.semester} · Section ${user?.section}`}
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 16px',
            textAlign: 'center', fontSize: 13, lineHeight: 1.6
          }}>
            <div style={{ fontSize: 22, fontFamily: 'Rajdhani', fontWeight: 700 }}>Sem 5</div>
            <div>2024–25</div>
          </div>
        </div>

        {/* Stats */}
        {user?.role === ROLES.ADMIN && (
          <div className="stats-grid mb-6">
            <div className="stat-card">
              <div className="stat-icon blue">📚</div>
              <div className="stat-info">
                <div className="value">{COURSES.length}</div>
                <div className="label">Total Courses</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon red">👤</div>
              <div className="stat-info">
                <div className="value">{FACULTY.length}</div>
                <div className="label">Faculty Members</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">🏛</div>
              <div className="stat-info">
                <div className="value">{ROOMS.length}</div>
                <div className="label">Rooms / Labs</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon amber">📅</div>
              <div className="stat-info">
                <div className="value">{SAMPLE_TIMETABLE.entries.length}</div>
                <div className="label">Scheduled Slots</div>
              </div>
            </div>
          </div>
        )}

        <div className="grid-2">
          {/* Quick Actions */}
          <div className="card">
            <div className="card-header"><h3>Quick Actions</h3></div>
            <div className="card-body">
              {user?.role === ROLES.ADMIN ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: '⚙️  Generate New Timetable', page: 'generate', variant: 'btn-primary' },
                    { label: '📅  View Timetable Grid', page: 'timetable', variant: 'btn-outline' },
                    { label: '⚠️  Check Conflicts', page: 'conflicts', variant: 'btn-ghost' },
                    { label: '📚  Manage Courses', page: 'courses', variant: 'btn-ghost' },
                  ].map(a => (
                    <button key={a.page} className={`btn ${a.variant}`} onClick={() => onNavigate(a.page)} style={{ justifyContent: 'flex-start' }}>
                      {a.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button className="btn btn-primary" onClick={() => onNavigate('timetable')} style={{ justifyContent: 'flex-start' }}>
                    📅  View My Timetable
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="card-header"><h3>Recent Activity</h3></div>
            <div className="card-body" style={{ padding: 0 }}>
              {recentActivity.map((a, i) => (
                <div key={i} style={{
                  padding: '12px 20px',
                  borderBottom: i < recentActivity.length - 1 ? '1px solid var(--juit-border)' : 'none',
                  display: 'flex', alignItems: 'flex-start', gap: 12
                }}>
                  <span className={`badge ${typeColor[a.type]}`} style={{ marginTop: 2, flexShrink: 0 }}>●</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--juit-text)' }}>{a.action}</div>
                    <div style={{ fontSize: 12, color: 'var(--juit-muted)', marginTop: 2 }}>{a.detail}</div>
                    <div style={{ fontSize: 11, color: 'var(--juit-muted)', marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}