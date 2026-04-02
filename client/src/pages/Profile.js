import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import TripCard from '../components/TripCard';

export default function Profile() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/users/${id}`).then(res => setProfile(res.data.user)).catch(() => navigate('/explore')).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" />;
  if (!profile) return null;

  const isOwn = currentUser?._id === id;

  return (
    <div className="container page" style={{ maxWidth: 860 }}>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 500, flexShrink: 0 }}>
            {profile.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 26, marginBottom: 4 }}>{profile.name}</h2>
            <p style={{ fontSize: 13, color: '#6b6b6b', marginBottom: '0.5rem' }}>{profile.location || 'Wandora traveller'}</p>
            {profile.bio && <p style={{ fontSize: 14, color: '#3a3a3a', lineHeight: 1.6, marginBottom: '0.75rem' }}>{profile.bio}</p>}
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {[
                [profile.followers?.length || 0, 'Followers'],
                [profile.following?.length || 0, 'Following'],
                [profile.tripsCreated?.length || 0, 'Trips'],
                [profile.countriesVisited?.length || 0, 'Countries'],
              ].map(([val, label]) => (
                <div key={label}>
                  <span style={{ fontSize: 18, fontWeight: 500 }}>{val}</span>
                  <span style={{ fontSize: 12, color: '#6b6b6b', marginLeft: 4 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          {!isOwn && (
            <button className="btn btn-outline" onClick={async () => { await api.post(`/users/${id}/follow`); }}>Follow</button>
          )}
        </div>

        {profile.countriesVisited?.length > 0 && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f0f0f0' }}>
            <p style={{ fontSize: 12, color: '#6b6b6b', marginBottom: '0.5rem' }}>Countries visited</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {profile.countriesVisited.map(c => <span key={c} className="badge badge-green">{c}</span>)}
            </div>
          </div>
        )}
      </div>

      {profile.tripsCreated?.length > 0 && (
        <>
          <h3 style={{ fontSize: 20, marginBottom: '1rem' }}>Trips organized</h3>
          <div className="grid-3">
            {profile.tripsCreated.map(trip => <TripCard key={trip._id} trip={trip} />)}
          </div>
        </>
      )}
    </div>
  );
}
