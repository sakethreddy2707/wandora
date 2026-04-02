import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const styles = {
  nav: { background: '#fff', borderBottom: '1px solid #e8e8e8', position: 'sticky', top: 0, zIndex: 100 },
  inner: { maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: '#085041', textDecoration: 'none' },
  logoSpan: { color: '#1D9E75' },
  links: { display: 'flex', alignItems: 'center', gap: 24 },
  link: { fontSize: 14, color: '#6b6b6b', textDecoration: 'none', fontWeight: 400 },
  avatar: { width: 34, height: 34, borderRadius: '50%', background: '#E1F5EE', color: '#085041', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  createBtn: { background: '#1D9E75', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 24, fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  logoutBtn: { background: 'transparent', border: '1px solid #e8e8e8', color: '#6b6b6b', padding: '6px 14px', borderRadius: 24, fontSize: 13, cursor: 'pointer' },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>Wan<span style={styles.logoSpan}>dora</span></Link>
        <div style={styles.links}>
          <Link to="/explore" style={styles.link}>Explore</Link>
          <Link to="/community" style={styles.link}>Community</Link>
          {user ? (
            <>
              <button style={styles.createBtn} onClick={() => navigate('/create-trip')}>+ New Trip</button>
              <div style={styles.avatar} onClick={() => navigate(`/profile/${user._id}`)}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <button style={styles.createBtn} onClick={() => navigate('/register')}>Join Now</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
