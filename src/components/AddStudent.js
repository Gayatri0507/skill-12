import React, { useState, useEffect } from 'react';
import { addStudent, updateStudent } from '../api/studentApi';

const AddStudent = ({ onStudentSaved, editingStudent, onCancelEdit }) => {
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Prefill form when editing
  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
      });
    } else {
      setForm({ name: '', email: '', course: '' });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.course.trim()) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, form);
      } else {
        await addStudent(form);
      }
      setForm({ name: '', email: '', course: '' });
      setError('');
      onStudentSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setForm({ name: '', email: '', course: '' });
    setError('');
    onCancelEdit();
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        {editingStudent ? '✏️ Update Student' : '➕ Add New Student'}
      </h2>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="e.g. Ravi Kumar"
            value={form.name}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="e.g. ravi@example.com"
            value={form.email}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course</label>
          <input
            id="course"
            type="text"
            name="course"
            placeholder="e.g. B.Tech CSE"
            value={form.course}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddStudent;
