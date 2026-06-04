import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import TimetableView from './pages/TimetableView';
import CoursesPage from './pages/Courses';
import FacultyPage from './pages/Faculty';
import RoomsPage from './pages/Rooms';
import GeneratePage from './pages/Generate';
import ConflictsPage from './pages/ConflictCheck';

function AppShell() {
  const [page, setPage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard onNavigate={setPage} />,
    timetable: <TimetableView />,
    courses: <CoursesPage />,
    faculty: <FacultyPage />,
    rooms: <RoomsPage />,
    generate: <GeneratePage onNavigate={setPage} />,
    conflicts: <ConflictsPage />,
  };

  return (
    <div className="app-layout">
      <Sidebar currentPage={page} onNavigate={setPage} />
      <main className="main-content">
        {pages[page] || pages.dashboard}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    </AuthProvider>
  );
}