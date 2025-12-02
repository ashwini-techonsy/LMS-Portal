import React, { useEffect, useState } from 'react';
import api from '../api/axios';

function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const load = async () => {
    const res = await api.get('/courses');
    setCourses(res.data.courses || []);
  };

  useEffect(() => { load(); }, []);

  const addCourse = async () => {
    if (!title) return alert('Title required');
    await api.post('/courses', { title, description: desc });
    setTitle(''); setDesc('');
    load();
  };

  return (
    <div>
      <h3>Courses</h3>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /><br/>
      <button onClick={addCourse}>Add Course</button>

      <ul style={{ marginTop: 12 }}>
        {courses.map(c => (
          <li key={c._id}>
            <strong>{c.title}</strong> — {c.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminCourses;
