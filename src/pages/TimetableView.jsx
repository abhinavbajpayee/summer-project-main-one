import React, { useState } from 'react';
import Navbar from '../components/Navbar';

import {
  DAYS,
  SLOTS,
  SAMPLE_TIMETABLE,
  FACULTY,
  COURSES,
  ROOMS
} from '../utils/data';

const getCourseById = (id) =>
  COURSES.find(c => c.id === id);

const getFacultyById = (id) =>
  FACULTY.find(f => f.id === id);

const getRoomById = (id) =>
  ROOMS.find(r => r.id === id);

export default function TimetableView() {

  /*
    CHANGE ROLE HERE

    "student"
    OR
    "faculty"
  */

const role = localStorage.getItem("role") || "student";

  const [selected, setSelected] = useState(null);

  const [selectedFaculty, setSelectedFaculty] =
    useState('F01');

  // Faculty timetable
  const facultyEntries =
    SAMPLE_TIMETABLE.entries.filter(
      entry => entry.faculty === selectedFaculty
    );

  // Student timetable
  const studentEntries =
    SAMPLE_TIMETABLE.entries;

  // Final entries based on role
  const entries =
    role === "faculty"
      ? facultyEntries
      : studentEntries;

  const getEntry = (day, slot) =>
    entries.find(
      e => e.day === day && e.slot === slot
    );

  return (
    <>
      <Navbar
        title={
          role === "faculty"
            ? "Faculty Timetable"
            : "My Timetable"
        }
      />

      <div className="page">

        {/* Top Card */}
        <div className="card mb-6">

          <div className="card-body">

            {role === "faculty" ? (

              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-end',
                  flexWrap: 'wrap'
                }}
              >

                {/* Faculty Dropdown */}
                <div
                  style={{
                    flex: 1,
                    minWidth: 320
                  }}
                >

                  <label className="form-label">
                    Select Faculty
                  </label>

                  <select
                    className="form-control"
                    value={selectedFaculty}
                    onChange={(e) =>
                      setSelectedFaculty(
                        e.target.value
                      )
                    }
                  >

                    {FACULTY.map(faculty => (

                      <option
                        key={faculty.id}
                        value={faculty.id}
                      >
                        {faculty.name}
                      </option>

                    ))}

                  </select>

                </div>

                <button className="btn btn-outline">
                  Export PDF
                </button>

              </div>

            ) : (

              <div>

                <h3 style={{ marginBottom: 6 }}>
                  CSE · Semester 5 · Section A
                </h3>

                <p
                  style={{
                    color: 'var(--juit-muted)'
                  }}
                >
                  Weekly class timetable
                </p>

              </div>

            )}

          </div>

        </div>

        {/* Timetable */}
        <div className="card">

          <div className="card-header">

            <h3>

              {role === "faculty"
                ? `${getFacultyById(selectedFaculty)?.name} Timetable`
                : "CSE Semester 5 - Section A"}

            </h3>

            <span className="badge badge-green">
              Active
            </span>

          </div>

          <div
            className="card-body"
            style={{
              padding: 0,
              overflowX: 'auto'
            }}
          >

            <table className="tt-grid">

              <thead>

                <tr>

                  <th>Time / Day</th>

                  {DAYS.map(day => (

                    <th key={day}>
                      {day.slice(0,3)}
                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {SLOTS.map(slot => (

                  <tr key={slot}>

                    {/* Time Column */}
                    <td
                      style={{
                        fontSize: 11,
                        lineHeight: 1.3
                      }}
                    >

                      {slot.split('-').map((t, i) => (

                        <div
                          key={i}
                          style={{
                            fontWeight:
                              i === 0 ? 700 : 400
                          }}
                        >
                          {t}
                        </div>

                      ))}

                    </td>

                    {/* Day Cells */}
                    {DAYS.map(day => {

                      const entry =
                        getEntry(day, slot);

                      const course =
                        entry
                          ? getCourseById(entry.course)
                          : null;

                      const room =
                        entry
                          ? getRoomById(entry.room)
                          : null;

                      return (

                        <td
                          key={day}
                          style={{ padding: 3 }}
                        >

                          {entry && course ? (

                            <div
                              className="tt-cell"
                              style={{
                                background:
                                  entry.color + '22',

                                borderLeft:
                                  `3px solid ${entry.color}`
                              }}

                              onClick={() =>
                                setSelected({
                                  entry,
                                  course,
                                  room
                                })
                              }
                            >

                              <div
                                className="tt-cell-title"
                                style={{
                                  color: entry.color
                                }}
                              >
                                {course.id}
                              </div>

                              <div
                                className="tt-cell-sub"
                                style={{
                                  color:
                                    'var(--juit-muted)'
                                }}
                              >
                                {room?.name}
                              </div>

                            </div>

                          ) : (

                            <div
                              style={{
                                height: '100%',
                                background:
                                  'transparent'
                              }}
                            />

                          )}

                        </td>

                      );

                    })}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Modal */}
        {selected && (

          <div
            className="modal-overlay"
            onClick={() => setSelected(null)}
          >

            <div
              className="modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <div className="modal-header">

                <h3
                  style={{
                    color: selected.entry.color
                  }}
                >
                  {selected.course.id}
                  {' — '}
                  {selected.course.name}
                </h3>

                <button
                  className="modal-close"
                  onClick={() =>
                    setSelected(null)
                  }
                >
                  ✕
                </button>

              </div>

              <div className="modal-body">

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      '1fr 1fr',
                    gap: 16
                  }}
                >

                  {[
                    {
                      label: 'Day',
                      value: selected.entry.day
                    },
                    {
                      label: 'Time Slot',
                      value: selected.entry.slot
                    },
                    {
                      label: 'Room',
                      value: selected.room?.name
                    },
                    {
                      label: 'Department',
                      value: selected.course.dept
                    },
                    {
                      label: 'Credits',
                      value: selected.course.credits
                    },
                    {
                      label: 'Type',
                      value: selected.course.type
                    },
                  ].map(item => (

                    <div key={item.label}>

                      <div
                        style={{
                          fontSize: 11,
                          color:
                            'var(--juit-muted)',
                          marginBottom: 3,
                          fontWeight: 700,
                          textTransform:
                            'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        {item.label}
                      </div>

                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 600,
                          color:
                            'var(--juit-text)'
                        }}
                      >
                        {item.value}
                      </div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        )}

      </div>
    </>
  );
}