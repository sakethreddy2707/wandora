import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MOCK_POSTS = [
  { id: 1, author: { name: 'Saketh N.', location: 'Hyderabad', initials: 'SN' }, content: 'Just landed in Maldives! The flight from Hyderabad was absolutely breathtaking. If you\'re planning this route, book your seaplane transfers at least 3 weeks early. Happy to share my full itinerary with anyone interested.', time: '2h ago', likes: 42, comments: 8 },
  { id: 2, author: { name: 'Prem P.', location: 'Cincinnati', initials: 'PP' }, content: 'Driving from Cincinnati to Colorado for the fall colors and it\'s unreal. The Rocky Mountain views are something else. Looking for 2 more people to join — we have cabin accommodation booked and plenty of hiking trails planned. Budget: ~$800 all-in.', time: '5h ago', likes: 27, comments: 14 },
  { id: 3, author: { name: 'Sam J.', location: 'Miami', initials: 'SJ' }, content: 'Just got back from Cancún and I\'m already planning my next trip back. Flew from Miami and it was the easiest getaway ever. The beaches, the food, the cenotes — absolutely worth it. If you\'re thinking about it, just go.', time: '1d ago', likes: 134, comments: 31 },
];

export default function Community() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [newPost, setNewPost] = useState('');
  const [liked, setLiked] = useState({});

  const handlePost = () => {
    if (!newPost.trim()) return;
    if (!user) return navigate('/login');
    const post = { id: Date.now(), author: { name: user.name, location: user.location || 'Wandora', initials: user.name?.charAt(0) + (user.name?.split(' ')[1]?.charAt(0) || '') }, content: newPost, time: 'just now', likes: 0, comments: 0 };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  const toggleLike = (id) => setLiked(l => ({ ...l, [id]: !l[id] }));

  return (
    <div className="container page" style={{ maxWidth: 680 }}>
      <h2 style={{ fontSize: 28, marginBottom: 4 }}>Community Feed</h2>
      <p style={{ color: '#6b6b6b', marginBottom: '1.75rem' }}>Stories and tips from fellow travellers</p>

      {/* Compose */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <textarea
          placeholder={user ? "Share a travel tip, trip story, or find companions..." : "Log in to share your travel story..."}
          value={newPost}
          onChange={e => setNewPost(e.target.value)}
          onFocus={() => { if (!user) navigate('/login'); }}
          style={{ minHeight: 90, marginBottom: '0.75rem', resize: 'vertical' }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-primary" onClick={handlePost} disabled={!newPost.trim()} style={{ fontSize: 13 }}>Post</button>
        </div>
      </div>

      {/* Posts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {posts.map(post => (
          <div key={post.id} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '0.75rem' }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, flexShrink: 0 }}>
                {post.author.initials}
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 500 }}>{post.author.name}</p>
                <p style={{ fontSize: 11, color: '#6b6b6b' }}>{post.author.location} · {post.time}</p>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: '#3a3a3a', marginBottom: '1rem' }}>{post.content}</p>
            <div style={{ display: 'flex', gap: 20, paddingTop: '0.75rem', borderTop: '1px solid #f0f0f0' }}>
              <button onClick={() => toggleLike(post.id)} style={{ background: 'none', border: 'none', fontSize: 13, color: liked[post.id] ? '#1D9E75' : '#6b6b6b', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                {liked[post.id] ? '♥' : '♡'} {post.likes + (liked[post.id] ? 1 : 0)} likes
              </button>
              <button style={{ background: 'none', border: 'none', fontSize: 13, color: '#6b6b6b', cursor: 'pointer', padding: 0 }}>
                ◯ {post.comments} replies
              </button>
              <button style={{ background: 'none', border: 'none', fontSize: 13, color: '#6b6b6b', cursor: 'pointer', padding: 0 }}>
                ↗ Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
