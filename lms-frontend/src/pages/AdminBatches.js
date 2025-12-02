import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import BatchDetails from './BatchDetails';

function AdminBatches() {
  const [batches, setBatches] = useState([]);
  const [name, setName] = useState('');
  const [selectedBatch, setSelectedBatch] = useState(null);

  const load = async () => {
    const res = await api.get('/batches');
    setBatches(res.data.batches || []);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!name) return alert('Enter batch name');
    await api.post('/batches', { name });
    setName(''); load();
  };

  return (
    <div>
      <h3>Batches</h3>
      <input placeholder="Batch name" value={name} onChange={e=>setName(e.target.value)} />
      <button onClick={create}>Create Batch</button>

      <ul style={{ marginTop: 12 }}>
        {batches.map(b => (
          <li key={b._id}>
            <strong>{b.name}</strong> — students: {b.students?.length || 0} — courses: {b.courses?.length || 0}
            <button style={{ marginLeft: 8 }} onClick={()=> setSelectedBatch(b)}>Open</button>
          </li>
        ))}
      </ul>

      {selectedBatch && <BatchDetails batch={selectedBatch} onClose={() => { setSelectedBatch(null); load(); }} />}
    </div>
  );
}

export default AdminBatches;
