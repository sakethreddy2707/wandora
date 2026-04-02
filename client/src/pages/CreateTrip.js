import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function CreateTrip() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', startDate: '', endDate: '',
    maxParticipants: 4, tags: '', status: 'open',
    destinations: [{ country: '', city: '' }],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const setDest = (i, field, val) => {
    const d = [...form.destinations];
    d[i] = { ...d[i], [field]: val };
    setForm(f => ({ ...f, destinations: d }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
      const res = await api.post('/trips', payload);
      navigate(`/trips/${res.data.trip._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create trip.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { marginTop: 4 };
  const labelStyle = { fontSize: 13, color: '#6b6b6b', display: 'block', marginBottom: 2 };

  return (
    <div className="container page" style={{ maxWidth: 680 }}>
      <h2 style={{ fontSize: 28, marginBottom: 4 }}>Create a Trip</h2>
      <p style={{ color: '#6b6b6b', marginBottom: '2rem' }}>Plan your adventure and invite fellow travellers</p>
      {error && <div style={{ background: '#FCEBEB', color: '#A32D2D', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: '1rem' }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div className="card">
          <h3 style={{ fontSize: 16, marginBottom: '1rem' }}>Basic info</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div><label style={labelStyle}>Trip title *</label><input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Japan in Autumn" required /></div>
            <div><label style={labelStyle}>Description *</label><textarea style={{ ...inputStyle, minHeight: 100 }} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Tell travellers what makes this trip special..." required /></div>
            <div className="grid-2">
              <div><label style={labelStyle}>Start date *</label><input style={inputStyle} type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} required /></div>
              <div><label style={labelStyle}>End date *</label><input style={inputStyle} type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} required /></div>
            </div>
            <div className="grid-2">
              <div><label style={labelStyle}>Max participants</label><input style={inputStyle} type="number" min={2} max={50} value={form.maxParticipants} onChange={e => set('maxParticipants', +e.target.value)} /></div>
              <div><label style={labelStyle}>Status</label><select style={inputStyle} value={form.status} onChange={e => set('status', e.target.value)}><option value="open">Open</option><option value="planning">Planning</option></select></div>
            </div>
            <div><label style={labelStyle}>Tags (comma-separated)</label><input style={inputStyle} value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="e.g. adventure, budget, culture" /></div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, marginBottom: '1rem' }}>Destinations</h3>
          {form.destinations.map((d, i) => (
            <div key={i} className="grid-2" style={{ marginBottom: '0.75rem' }}>
              <div><label style={labelStyle}>Country *</label><input style={inputStyle} value={d.country} onChange={e => setDest(i, 'country', e.target.value)} placeholder="Japan" required /></div>
              <div><label style={labelStyle}>City *</label><input style={inputStyle} value={d.city} onChange={e => setDest(i, 'city', e.target.value)} placeholder="Tokyo" required /></div>
            </div>
          ))}
          <button type="button" className="btn btn-outline" style={{ fontSize: 13 }} onClick={() => setForm(f => ({ ...f, destinations: [...f.destinations, { country: '', city: '' }] }))}>
            + Add destination
          </button>
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
          {loading ? 'Creating trip...' : 'Create trip'}
        </button>
      </form>
    </div>
  );
}
