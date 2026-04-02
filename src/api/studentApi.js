// ─── Local Storage Mock API ───────────────────────────────────────────────────
// Replaces Spring Boot backend calls with browser localStorage so the app
// works fully offline without any backend server.

const STORAGE_KEY = 'student_management_data';

const getStore = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { students: [], nextId: 1 };
  } catch {
    return { students: [], nextId: 1 };
  }
};

const saveStore = (store) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
};

// Simulate async API response shape: { data: ... }
const ok = (data) => Promise.resolve({ data });

// GET all students
export const getAllStudents = () => {
  const store = getStore();
  return ok(store.students);
};

// POST new student
export const addStudent = (student) => {
  const store = getStore();
  const newStudent = { ...student, id: store.nextId++ };
  store.students.push(newStudent);
  saveStore(store);
  return ok(newStudent);
};

// PUT update student
export const updateStudent = (id, student) => {
  const store = getStore();
  const idx = store.students.findIndex((s) => s.id === id);
  if (idx === -1) return Promise.reject(new Error('Student not found'));
  store.students[idx] = { ...store.students[idx], ...student };
  saveStore(store);
  return ok(store.students[idx]);
};

// DELETE student
export const deleteStudent = (id) => {
  const store = getStore();
  store.students = store.students.filter((s) => s.id !== id);
  saveStore(store);
  return ok({ message: 'Deleted' });
};
