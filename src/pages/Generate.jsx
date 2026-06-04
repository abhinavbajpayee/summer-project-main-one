import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { DEPARTMENTS, CONFLICT_RULES } from '../utils/data';

const STEPS = ['Configure', 'Set Constraints', 'Generate', 'Review'];

export default function GeneratePage({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState({ dept: 'CSE', semester: '5', section: 'A', algo: 'greedy' });
  const [constraints, setConstraints] = useState({ maxPerDay: 5, lunchBreak: true, labContiguous: true, avoidSaturday: false });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setStep(3);
    }, 2500);
  };

  return (
    <>
      <Navbar title="Generate Timetable" />
      <div className="page">
        {/* Stepper */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 28 }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i <= step ? 'var(--juit-blue)' : 'var(--juit-border)',
                  color: i <= step ? '#fff' : 'var(--juit-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 14, flexShrink: 0,
                  transition: 'background 0.3s'
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: 14, fontWeight: i === step ? 700 : 400, color: i === step ? 'var(--juit-blue)' : 'var(--juit-muted)' }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? 'var(--juit-blue)' : 'var(--juit-border)', margin: '0 12px', transition: 'background 0.3s' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 0: Configure */}
        {step === 0 && (
          <div className="card">
            <div className="card-header"><h3>Step 1 — Configure Parameters</h3></div>
            <div className="card-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Department *</label>
                  <select className="form-control" value={config.dept} onChange={e => setConfig({...config, dept: e.target.value})}>
                    {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Semester *</label>
                  <select className="form-control" value={config.semester} onChange={e => setConfig({...config, semester: e.target.value})}>
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Section</label>
                  <select className="form-control" value={config.section} onChange={e => setConfig({...config, section: e.target.value})}>
                    {['A','B','C','All'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Algorithm</label>
                  <select className="form-control" value={config.algo} onChange={e => setConfig({...config, algo: e.target.value})}>
                    <option value="greedy">Greedy Constraint Solver</option>
                    <option value="backtrack">Backtracking</option>
                    <option value="genetic">Genetic Algorithm</option>
                  </select>
                </div>
              </div>
              <div className="alert alert-warning" style={{ marginTop: 8 }}>
                <span>ℹ️</span>
                <span>Ensure all courses, faculty, and rooms for {config.dept} Sem {config.semester} are configured before generating.</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setStep(1)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 1: Constraints */}
        {step === 1 && (
          <div className="card">
            <div className="card-header"><h3>Step 2 — Set Constraints</h3></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Max Teaching Hours per Faculty per Day</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <input type="range" min={3} max={8} value={constraints.maxPerDay}
                    onChange={e => setConstraints({...constraints, maxPerDay: +e.target.value})}
                    style={{ flex: 1 }} />
                  <span style={{ fontWeight: 700, color: 'var(--juit-blue)', minWidth: 20 }}>{constraints.maxPerDay}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
                {[
                  { key: 'lunchBreak', label: 'Reserve 12:00–2:00 PM as lunch break', sub: 'No classes scheduled during lunch hours' },
                  { key: 'labContiguous', label: 'Lab sessions must be contiguous (2 hrs)', sub: 'Lab slots scheduled back-to-back' },
                  { key: 'avoidSaturday', label: 'Avoid Saturday scheduling if possible', sub: 'Saturday classes only when necessary' },
                ].map(c => (
                  <label key={c.key} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                    <input type="checkbox" style={{ marginTop: 3 }} checked={constraints[c.key]}
                      onChange={e => setConstraints({...constraints, [c.key]: e.target.checked})} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{c.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--juit-muted)' }}>{c.sub}</div>
                    </div>
                  </label>
                ))}
              </div>

              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--juit-text)', marginBottom: 8 }}>Hard Constraint Rules (always enforced)</div>
                {CONFLICT_RULES.map((r, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--juit-muted)', marginBottom: 5 }}>
                    <span style={{ color: 'var(--juit-blue)', flexShrink: 0 }}>✓</span>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 2: Generate */}
        {step === 2 && (
          <div className="card">
            <div className="card-header"><h3>Step 3 — Generate</h3></div>
            <div className="card-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
              {generating ? (
                <div>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>⚙️</div>
                  <h3 style={{ color: 'var(--juit-blue)', marginBottom: 8 }}>Generating Timetable...</h3>
                  <p style={{ color: 'var(--juit-muted)', fontSize: 14 }}>Running constraint satisfaction solver for {config.dept} Sem {config.semester} Section {config.section}</p>
                  <div style={{ marginTop: 20, height: 6, background: 'var(--juit-border)', borderRadius: 3, overflow: 'hidden', maxWidth: 300, margin: '20px auto 0' }}>
                    <div style={{ height: '100%', background: 'var(--juit-blue)', borderRadius: 3, width: '60%', animation: 'pulse 1s infinite' }} />
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
                  <h3 style={{ marginBottom: 8 }}>Ready to Generate</h3>
                  <p style={{ color: 'var(--juit-muted)', fontSize: 14, marginBottom: 24 }}>
                    {config.dept} · Semester {config.semester} · Section {config.section}<br/>
                    Algorithm: <strong>{config.algo}</strong>
                  </p>
                  <button className="btn btn-primary" style={{ fontSize: 16, padding: '12px 32px' }} onClick={handleGenerate}>
                    ⚙️ Generate Timetable
                  </button>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && generated && (
          <div>
            <div className="alert alert-success" style={{ marginBottom: 16 }}>
              <span>✅</span>
              <span><strong>Timetable generated successfully!</strong> 20 slots scheduled, 0 conflicts detected.</span>
            </div>
            <div className="card">
              <div className="card-header"><h3>Generation Summary</h3></div>
              <div className="card-body">
                <div className="grid-2">
                  {[
                    { label: 'Total Slots Scheduled', value: '20', icon: '📅' },
                    { label: 'Courses Covered', value: '6', icon: '📚' },
                    { label: 'Faculty Assigned', value: '3', icon: '👤' },
                    { label: 'Rooms Used', value: '5', icon: '🏛' },
                    { label: 'Conflicts Detected', value: '0', icon: '✅' },
                    { label: 'Algorithm Used', value: config.algo, icon: '⚙️' },
                  ].map(s => (
                    <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--juit-border)' }}>
                      <span style={{ fontSize: 22 }}>{s.icon}</span>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--juit-muted)' }}>{s.label}</div>
                        <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Rajdhani', color: 'var(--juit-text)' }}>{s.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline" onClick={() => { setStep(0); setGenerated(false); }}>Generate Another</button>
                <button className="btn btn-primary" onClick={() => onNavigate('timetable')}>View Timetable →</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}