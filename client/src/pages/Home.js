import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import TripCard from '../components/TripCard';

export default function Home() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/trips?limit=6').then(res => setTrips(res.data.trips || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e8e8', padding: '5rem 1.5rem 4rem' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#E1F5EE', color: '#085041', fontSize: 12, padding: '4px 12px', borderRadius: 20, marginBottom: '1.25rem', fontWeight: 500 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1D9E75', display: 'inline-block' }} />
            Global Travel Network
          </span>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)', lineHeight: 1.1, marginBottom: '1.25rem', color: '#1a1a1a' }}>
            Travel Together,{' '}
            <em style={{ color: '#1D9E75', fontStyle: 'italic' }}>Discover More</em>
          </h1>
          <p style={{ fontSize: 17, color: '#6b6b6b', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 540, margin: '0 auto 2rem' }}>
            Connect with fellow travellers, share routes, and experience the world through a collaborative community built for explorers.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/explore')}>Explore Trips</button>
            <button className="btn btn-outline" onClick={() => navigate('/register')}>Join the Community</button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e8e8e8', padding: '1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
          {[['48K+', 'Global travellers'], ['120+', 'Countries covered'], ['3.2K', 'Active trips']].map(([val, label]) => (
            <div key={label} style={{ padding: '1rem', background: '#f7f7f5', borderRadius: 10 }}>
              <div style={{ fontSize: 26, fontFamily: "'Playfair Display', serif", fontWeight: 600, color: '#1D9E75' }}>{val}</div>
              <div style={{ fontSize: 12, color: '#6b6b6b', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured trips */}
      <div className="container" style={{ paddingTop: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: 24 }}>Featured Trips</h2>
            <p style={{ fontSize: 13, color: '#6b6b6b', marginTop: 4 }}>Community-led adventures open for travellers</p>
          </div>
          <button className="btn btn-outline" onClick={() => navigate('/explore')}>View all</button>
        </div>
        {loading ? <div className="spinner" /> : (
          <div className="grid-3">
            {trips.length > 0 ? trips.map(trip => <TripCard key={trip._id} trip={trip} />) : (
              [
                { _id: '1', title: 'Japan in Autumn', destinations: [{ city: 'Tokyo' }, { city: 'Kyoto' }], startDate: '2025-10-12', endDate: '2025-10-26', maxParticipants: 8, participants: [1, 2, 3, 4], status: 'open', organizer: { name: 'Maria K.' } },
                { _id: '2', title: 'Athens to Santorini', destinations: [{ city: 'Athens' }, { city: 'Santorini' }], startDate: '2025-09-03', endDate: '2025-09-12', maxParticipants: 6, participants: [1, 2, 3, 4], status: 'open', organizer: { name: 'James R.' } },
                { _id: '3', title: 'Costa Rica Eco Tour', destinations: [{ city: 'San José' }, { city: 'Manuel Antonio' }], startDate: '2025-11-01', endDate: '2025-11-11', maxParticipants: 10, participants: [1, 2, 3, 4], status: 'open', organizer: { name: 'Sofia M.' } },
              ].map(trip => <TripCard key={trip._id} trip={trip} />)
            )}
          </div>
        )}
      </div>

      {/* CTA */}
      <div style={{ margin: '3rem 1.5rem', background: '#E1F5EE', borderRadius: 16, padding: '3rem 2rem', textAlign: 'center', maxWidth: 1100, marginLeft: 'auto', marginRight: 'auto' }}>
        <h2 style={{ fontSize: 28, color: '#085041', marginBottom: '0.75rem' }}>Ready to explore the world?</h2>
        <p style={{ color: '#0F6E56', marginBottom: '1.5rem' }}>Create your first trip or join an existing one — the community is waiting.</p>
        <button className="btn btn-primary" onClick={() => navigate('/register')}>Get started for free</button>
      </div>
    </div>
  );
}
