import React, { useEffect, useState } from 'react';
import api from '../api/axios';

function BatchDetails({ batch, onClose }) {
  const [students, setStudents] = useState(batch.students || []);
  const [courses, setCourses] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('');

  useEffect(() => {
    api.get('/courses').then(res => setCourses(res.data.courses || []));
    // refresh batch details from backend to get latest students
    api.get(`/batches/${batch._id}`).then(res => setStudents(res.data.batch.students || []));
  }, [batch._id]);

  const addStudent = async () => {
    if (!studentEmail || !studentPassword) return alert('Provide email + password');
    await api.post(`/batches/${batch._id}/add-student`, { name: studentName, email: studentEmail, password: studentPassword });
    const res = await api.get(`/batches/${batch._id}`);
    setStudents(res.data.batch.students || []);
    setStudentName(''); setStudentEmail(''); setStudentPassword('');
  };

  const assignCourse = async (courseId) => {
    await api.post(`/batches/${batch._id}/assign-course`, { courseId });
    // optionally refresh students
    const res = await api.get(`/batches/${batch._id}`);
    setStudents(res.data.batch.students || []);
    alert('Course assigned to batch');
  };

  return (
    <div style={{ marginTop: 20, padding: 12, border: '1px solid #ddd' }}>
      <h4>Batch: {batch.name}</h4>
      <button onClick={onClose}>Close</button>

      <section style={{ marginTop: 12 }}>
        <h5>Add Student</h5>
        <input placeholder="Name" value={studentName} onChange={e=>setStudentName(e.target.value)} /><br/>
        <input placeholder="Email" value={studentEmail} onChange={e=>setStudentEmail(e.target.value)} /><br/>
        <input placeholder="Password" value={studentPassword} onChange={e=>setStudentPassword(e.target.value)} /><br/>
        <button onClick={addStudent}>Add Student to Batch</button>
      </section>

      <section style={{ marginTop: 12 }}>
        <h5>Students</h5>
        <ul>
          {students.map(s => <li key={s._id}>{s.name || s.email} — {s.email}</li>)}
        </ul>
      </section>

      <section style={{ marginTop: 12 }}>
        <h5>Assign Course to Batch</h5>
        <ul>
          {courses.map(c => (
            <li key={c._id}>
              <strong>{c.title}</strong> — {c.description}
              <button style={{ marginLeft: 8 }} onClick={()=>assignCourse(c._id)}>Assign to Batch</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default BatchDetails;
