import React from 'react';
import { deleteStudent } from '../api/studentApi';

const StudentList = ({ students, onDelete, onEdit, loading }) => {

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await deleteStudent(id);
      onDelete(id);
    } catch (err) {
      alert('Failed to delete student. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="table-card">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-card">
      <div className="table-header">
        <h2 className="table-title">📋 Student Records</h2>
        <span className="badge">{students.length} student{students.length !== 1 ? 's' : ''}</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>🎓 No students found. Add your first student using the form.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id} className="table-row">
                  <td className="cell-index">{index + 1}</td>
                  <td className="cell-name">{student.name}</td>
                  <td className="cell-email">{student.email}</td>
                  <td>
                    <span className="course-badge">{student.course}</span>
                  </td>
                  <td className="cell-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(student)}
                      title="Edit student"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(student.id, student.name)}
                      title="Delete student"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
