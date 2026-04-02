import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function TripDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/trips/${id}`).then(res => setTrip(res.data.trip)).catch(() => navigate('/explore')).finally(() => setLoading(false));
  }, [id]);

  const handleJoin = async () => {
    if (!user) return navigate('/login');
    setJoining(true);
    try {
      await api.post(`/trips/${id}/join`);
      setMessage('Join request sent! The organizer will review your request.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not join trip.');
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <div className="spinner" />;
  if (!trip) return null;

  const spotsLeft = trip.maxParticipants - (trip.participants?.length || 0);
  const isOrganizer = user?._id === trip.organizer?._id;
  const isParticipant = trip.participants?.some(p => p._id === user?._id);

  return (
    <div className="container page" style={{ maxWidth: 800 }}>
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#6b6b6b', fontSize: 13, cursor: 'pointer', marginBottom: '1rem', padding: 0 }}>← Back</button>

      <div style={{ height: 220, background: '#E1F5EE', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, marginBottom: '1.5rem' }}>✈️</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>
        <div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {trip.tags?.map(tag => <span key={tag} className="badge badge-green">{tag}</span>)}
          </div>
          <h1 style={{ fontSize: 32, marginBottom: '0.5rem' }}>{trip.title}</h1>
          <p style={{ color: '#6b6b6b', fontSize: 14, marginBottom: '1.5rem' }}>
            {trip.destinations?.map(d => `${d.city}, ${d.country}`).join(' → ')}
          </p>
          <p style={{ lineHeight: 1.7, color: '#3a3a3a', marginBottom: '1.5rem' }}>{trip.description}</p>

          {trip.itinerary?.length > 0 && (
            <div>
              <h3 style={{ fontSize: 18, marginBottom: '1rem' }}>Itinerary</h3>
              {trip.itinerary.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: '0.75rem' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
                    {item.day}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 500 }}>{item.activity}</p>
                    <p style={{ fontSize: 12, color: '#6b6b6b' }}>{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                ['Dates', trip.startDate && trip.endDate ? `${format(new Date(trip.startDate), 'MMM d')} – ${format(new Date(trip.endDate), 'MMM d, yyyy')}` : '—'],
                ['Duration', `${Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / 86400000)} days`],
                ['Spots left', `${spotsLeft} / ${trip.maxParticipants}`],
                ['Status', trip.status],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: '#6b6b6b' }}>{label}</span>
                  <span style={{ fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>

            {message && <div style={{ marginTop: '1rem', padding: '10px 12px', borderRadius: 8, background: '#E1F5EE', color: '#085041', fontSize: 13 }}>{message}</div>}

            {!isOrganizer && !isParticipant && (
              <button className="btn btn-primary" onClick={handleJoin} disabled={joining || spotsLeft === 0} style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                {joining ? 'Sending request...' : spotsLeft === 0 ? 'Trip is full' : 'Request to join'}
              </button>
            )}
            {isOrganizer && <div style={{ marginTop: '1rem', padding: '8px', borderRadius: 8, background: '#f7f7f5', fontSize: 12, color: '#6b6b6b', textAlign: 'center' }}>You are the organizer</div>}
            {isParticipant && <div style={{ marginTop: '1rem', padding: '8px', borderRadius: 8, background: '#E1F5EE', fontSize: 12, color: '#085041', textAlign: 'center' }}>You are a participant</div>}
          </div>

          {/* Organizer */}
          <div className="card">
            <p style={{ fontSize: 12, color: '#6b6b6b', marginBottom: '0.75rem' }}>Organizer</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate(`/profile/${trip.organizer?._id}`)}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 500 }}>
                {trip.organizer?.name?.charAt(0)}
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 500 }}>{trip.organizer?.name}</p>
                <p style={{ fontSize: 12, color: '#6b6b6b' }}>{trip.organizer?.location || 'Wandora member'}</p>
              </div>
            </div>
          </div>

          {/* Participants */}
          {trip.participants?.length > 0 && (
            <div className="card">
              <p style={{ fontSize: 12, color: '#6b6b6b', marginBottom: '0.75rem' }}>Participants ({trip.participants.length})</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {trip.participants.map(p => (
                  <div key={p._id} style={{ width: 32, height: 32, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500 }} title={p.name}>
                    {p.name?.charAt(0)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
