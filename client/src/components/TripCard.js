import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const EMOJIS = { Asia: '🏯', Europe: '🏛', Americas: '🌿', Africa: '🦁', default: '✈️' };

const statusColors = {
  open: { bg: '#E1F5EE', color: '#085041' },
  full: { bg: '#FAECE7', color: '#4A1B0C' },
  planning: { bg: '#FAEEDA', color: '#412402' },
  completed: { bg: '#F1EFE8', color: '#444441' },
};

export default function TripCard({ trip }) {
  const navigate = useNavigate();
  const spotsLeft = trip.maxParticipants - (trip.participants?.length || 0);
  const status = statusColors[trip.status] || statusColors.open;
  const continent = trip.destinations?.[0]?.country ? 'Asia' : 'default';
  const emoji = EMOJIS[continent] || EMOJIS.default;

  return (
    <div
      onClick={() => navigate(`/trips/${trip._id}`)}
      style={{ background: '#fff', border: '1px solid #e8e8e8', borderRadius: 12, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
    >
      <div style={{ height: 110, background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
        {emoji}
      </div>
      <div style={{ padding: '12px 14px' }}>
        <h3 style={{ fontSize: 15, fontFamily: "'Playfair Display', serif", marginBottom: 6, color: '#1a1a1a' }}>{trip.title}</h3>
        <p style={{ fontSize: 12, color: '#6b6b6b', marginBottom: 8 }}>
          {trip.destinations?.map(d => d.city).join(' → ')}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: '#6b6b6b' }}>
            {trip.startDate ? format(new Date(trip.startDate), 'MMM d') : '—'}
            {' · '}
            {Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / 86400000)} days
          </span>
          <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 10, background: status.bg, color: status.color }}>
            {spotsLeft > 0 ? `${spotsLeft} spots` : 'Full'}
          </span>
        </div>
        {trip.organizer && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, paddingTop: 10, borderTop: '1px solid #f0f0f0' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#085041', fontWeight: 500 }}>
              {trip.organizer.name?.charAt(0)}
            </div>
            <span style={{ fontSize: 11, color: '#6b6b6b' }}>{trip.organizer.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
