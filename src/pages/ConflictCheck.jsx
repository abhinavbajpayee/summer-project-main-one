import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const CONFLICTS = [
  { id: 1, type: 'Faculty Clash', severity: 'high', desc: 'Dr. Amit Gupta is scheduled for CS501 and CS201 both at Tuesday 10:00–11:00', affectedCourses: ['CS501', 'CS201'], day: 'Tuesday', slot: '10:00-11:00', status: 'open' },
  { id: 2, type: 'Room Double-Booking', severity: 'high', desc: 'Room 201 is assigned to both CS301 and IT301 on Wednesday 9:00–10:00', affectedCourses: ['CS301', 'IT301'], day: 'Wednesday', slot: '9:00-10:00', status: 'open' },
  { id: 3, type: 'Lab Not Contiguous', severity: 'medium', desc: 'CS-LAB2 for Section B is scheduled in non-contiguous slots on Thursday', affectedCourses: ['CS-LAB2'], day: 'Thursday', slot: '10:00-11:00', status: 'open' },
  { id: 4, type: 'Overload', severity: 'low', desc: 'Dr. Priya Sharma has 6 hours on Monday, exceeding the 5-hour daily limit', affectedCourses: ['CS301', 'CS401'], day: 'Monday', slot: 'All day', status: 'resolved' },
];

export default function ConflictsPage() {
  const [conflicts, setConflicts] = useState(CONFLICTS);

  const resolve = id => setConflicts(conflicts.map(c => c.id === id ? { ...c, status: 'resolved' } : c));

  const open = conflicts.filter(c => c.status === 'open');
  const resolved = conflicts.filter(c => c.status === 'resolved');

  const severityColor = { high: 'badge-red', medium: 'badge-amber', low: 'badge-gray' };
  const severityBg = { high: '#fdecea', medium: '#fef6e4', low: '#f0f2f5' };
  const severityBorder = { high: 'var(--juit-red)', medium: '#e0980a', low: '#aab' };

  return (
    <>
      <Navbar title="Conflict Detection" />
      <div className="page">
        {/* Summary */}
        <div className="stats-grid mb-6">
          <div className="stat-card">
            <div className="stat-icon red">⚠️</div>
            <div className="stat-info"><div className="value">{open.length}</div><div className="label">Open Conflicts</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">✅</div>
            <div className="stat-info"><div className="value">{resolved.length}</div><div className="label">Resolved</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue">🔍</div>
            <div className="stat-info"><div className="value">{conflicts.length}</div><div className="label">Total Detected</div></div>
          </div>
        </div>

        {open.length > 0 && (
          <div className="alert alert-danger mb-6">
            <span>⚠️</span>
            <span><strong>{open.length} conflict(s) require your attention</strong> before the timetable can be published.</span>
          </div>
        )}

        {open.length === 0 && (
          <div className="alert alert-success mb-6">
            <span>✅</span>
            <span><strong>No open conflicts!</strong> The timetable is ready to publish.</span>
          </div>
        )}

        {/* Open conflicts */}
        {open.length > 0 && (
          <div className="card mb-6">
            <div className="card-header">
              <h3>Open Conflicts ({open.length})</h3>
              <button className="btn btn-sm btn-primary">Auto-Resolve All</button>
            </div>
            <div style={{ padding: '8px 0' }}>
              {open.map(c => (
                <div key={c.id} style={{
                  margin: '8px 16px', padding: 16, borderRadius: 10,
                  background: severityBg[c.severity], borderLeft: `4px solid ${severityBorder[c.severity]}`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className={`badge ${severityColor[c.severity]}`}>{c.severity.toUpperCase()}</span>
                      <strong style={{ fontSize: 14 }}>{c.type}</strong>
                    </div>
                    <button className="btn btn-sm btn-primary" onClick={() => resolve(c.id)}>Resolve</button>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--juit-text)', marginBottom: 8 }}>{c.desc}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: 12 }}>
                    <span style={{ color: 'var(--juit-muted)' }}>📅 {c.day} · {c.slot}</span>
                    {c.affectedCourses.map(course => (
                      <span key={course} className="badge badge-blue" style={{ fontSize: 11 }}>{course}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resolved */}
        <div className="card">
          <div className="card-header"><h3>Resolved Conflicts ({resolved.length})</h3></div>
          {resolved.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--juit-muted)', fontSize: 14 }}>No resolved conflicts yet</div>
          ) : (
            <div style={{ padding: '8px 0' }}>
              {resolved.map(c => (
                <div key={c.id} style={{
                  margin: '8px 16px', padding: 14, borderRadius: 10,
                  background: 'var(--juit-gray)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                      <span className="badge badge-green">RESOLVED</span>
                      <strong style={{ fontSize: 14 }}>{c.type}</strong>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--juit-muted)' }}>{c.desc}</p>
                  </div>
                  <span style={{ fontSize: 20 }}>✓</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}