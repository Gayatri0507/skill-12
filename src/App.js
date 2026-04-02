import React, { useState, useEffect, useCallback } from 'react';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import { getAllStudents } from './api/studentApi';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setFetchError('⚠️ Could not load students from local storage.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Called after Add or Update
  const handleStudentSaved = () => {
    setEditingStudent(null);
    fetchStudents();
  };

  // Called after Delete
  const handleStudentDeleted = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">🎓</div>
          <div>
            <h1 className="app-title">Student Management System</h1>
            <p className="app-subtitle">Student CRUD — React + Local Storage</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {fetchError && (
          <div className="alert alert-error alert-global">{fetchError}</div>
        )}

        <div className="layout">
          {/* Left Panel — Form */}
          <aside className="layout-form">
            <AddStudent
              onStudentSaved={handleStudentSaved}
              editingStudent={editingStudent}
              onCancelEdit={handleCancelEdit}
            />
          </aside>

          {/* Right Panel — Table */}
          <section className="layout-table">
            <StudentList
              students={students}
              onDelete={handleStudentDeleted}
              onEdit={handleEdit}
              loading={loading}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Student Management System &bull; Local Storage + React &bull; FSAD Skill #12</p>
      </footer>
    </div>
  );
}

export default App;
