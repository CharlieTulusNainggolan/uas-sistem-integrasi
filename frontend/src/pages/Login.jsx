import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Lock, User } from 'lucide-react';
import api from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('superadmin');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.login({ username, password });
      localStorage.setItem('wms_token', res.token);
      localStorage.setItem('wms_user', JSON.stringify(res.user));
      window.location.href = '/';
    } catch (err) {
      setError(err.data?.message || 'Login gagal. Periksa username dan password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const resUrl = await api.getGoogleAuthUrl();
      if (resUrl && resUrl.url) {
        window.location.href = resUrl.url;
        return;
      }
      setError('Gagal mendapatkan URL Google Auth.');
    } catch (err) {
      console.error('Google OAuth error', err);
      setError('Google OAuth Login gagal. Silakan periksa koneksi Anda.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)', color: 'var(--text-primary)', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Layers size={56} color="var(--primary)" style={{ marginBottom: '1rem', filter: 'drop-shadow(0 4px 6px rgba(99, 102, 241, 0.3))' }} />
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}>Aero<span style={{ color: 'var(--primary)' }}>WMS</span></h2>
          <p className="text-muted" style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Enterprise Login & Google OAuth 2.0</p>
        </div>
        
        {error && <div style={{ background: 'var(--danger-transparent)', color: 'var(--danger)', padding: '0.8rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>{error}</div>}

        {/* Google OAuth 2.0 Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={googleLoading}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            padding: '0.85rem 1rem',
            marginBottom: '1.2rem',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '8px',
            color: 'var(--text-primary)',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.29C.47 8.21 0 10.05 0 12s.47 3.79 1.29 5.42l3.99-3.15z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.58l3.99 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
          </svg>
          {googleLoading ? 'Menghubungkan Google...' : 'Continue with Google'}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1rem 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
          <span style={{ padding: '0 0.75rem' }}>atau dengan username</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem 1rem', transition: 'var(--transition)' }}>
            <User size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input 
              type="text" 
              placeholder="Username" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '1rem' }}
              required 
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem 1rem', transition: 'var(--transition)' }}>
            <Lock size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '1rem' }}
              required 
            />
          </div>

          <button type="submit" style={{ marginTop: '0.5rem', padding: '1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Belum punya akun? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Daftar Akun Baru</Link>
        </div>

        <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '0.8rem', fontWeight: '500' }}>Quick Access Demo Accounts:</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('superadmin')}>SuperAdmin</span>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('manager')}>Manager</span>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('operator')}>Operator</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
