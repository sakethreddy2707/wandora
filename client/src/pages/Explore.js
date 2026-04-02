import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import TripCard from '../components/TripCard';

const FILTERS = ['All', 'Asia', 'Europe', 'Americas', 'Africa', 'Oceania'];

export default function Explore() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const query = `?page=${page}&limit=9${search ? `&q=${search}` : ''}${filter !== 'All' ? `&region=${filter}` : ''}`;
    api.get(`/trips${query}`)
      .then(res => { setTrips(res.data.trips || []); setTotalPages(res.data.pages || 1); })
      .catch(() => setTrips([]))
      .finally(() => setLoading(false));
  }, [page, filter, search]);

  return (
    <div className="container page">
      <h2 style={{ fontSize: 28, marginBottom: 4 }}>Explore Trips</h2>
      <p style={{ color: '#6b6b6b', marginBottom: '1.5rem' }}>Find your next adventure</p>

      {/* Search */}
      <div style={{ display: 'flex', gap: 10, marginBottom: '1.25rem' }}>
        <input
          placeholder="Search destinations, trips..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          style={{ maxWidth: 360 }}
        />
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => { setFilter(f); setPage(1); }}
            style={{ padding: '6px 16px', borderRadius: 20, border: '1px solid', fontSize: 13, cursor: 'pointer', background: filter === f ? '#1D9E75' : '#fff', color: filter === f ? '#fff' : '#6b6b6b', borderColor: filter === f ? '#1D9E75' : '#e8e8e8' }}
          >{f}</button>
        ))}
      </div>

      {loading ? <div className="spinner" /> : (
        <>
          <div className="grid-3">
            {trips.length > 0 ? trips.map(trip => <TripCard key={trip._id} trip={trip} />) : (
              <p style={{ color: '#6b6b6b', gridColumn: '1/-1', textAlign: 'center', padding: '3rem 0' }}>No trips found. Be the first to create one!</p>
            )}
          </div>
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: '2rem' }}>
              <button className="btn btn-outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</button>
              <span style={{ alignSelf: 'center', fontSize: 13, color: '#6b6b6b' }}>Page {page} of {totalPages}</span>
              <button className="btn btn-outline" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
