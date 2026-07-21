import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Lock, User, Mail, UserCheck } from 'lucide-react';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.register(formData);
      localStorage.setItem('wms_token', res.token);
      localStorage.setItem('wms_user', JSON.stringify(res.user));
      window.location.href = '/';
    } catch (err) {
      console.error('Register error', err);
      if (err.data && err.data.errors) {
        const firstErrorKey = Object.keys(err.data.errors)[0];
        setError(err.data.errors[firstErrorKey][0]);
      } else {
        setError(err.data?.message || 'Registrasi gagal. Silakan periksa data Anda.');
      }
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
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)', color: 'var(--text-primary)', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ marginBottom: '1.8rem' }}>
          <Layers size={56} color="var(--primary)" style={{ marginBottom: '0.8rem', filter: 'drop-shadow(0 4px 6px rgba(99, 102, 241, 0.3))' }} />
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}>Aero<span style={{ color: 'var(--primary)' }}>WMS</span></h2>
          <p className="text-muted" style={{ color: 'var(--text-secondary)', marginTop: '0.4rem', fontSize: '0.95rem' }}>Buat Akun Baru & Google OAuth 2.0</p>
        </div>

        {error && (
          <div style={{ background: 'var(--danger-transparent)', color: 'var(--danger)', padding: '0.8rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
            {error}
          </div>
        )}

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
          onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)')}
          onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.29C.47 8.21 0 10.05 0 12s.47 3.79 1.29 5.42l3.99-3.15z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.58l3.99 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
          </svg>
          {googleLoading ? 'Menghubungkan Google...' : 'Continue with Google'}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1.2rem 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
          <span style={{ padding: '0 0.75rem' }}>atau daftar formulir</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem 1rem', transition: 'var(--transition)' }}>
            <UserCheck size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input
              type="text"
              name="full_name"
              placeholder="Nama Lengkap"
              value={formData.full_name}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '0.95rem' }}
              required
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem 1rem', transition: 'var(--transition)' }}>
            <User size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '0.95rem' }}
              required
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem 1rem', transition: 'var(--transition)' }}>
            <Mail size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input
              type="email"
              name="email"
              placeholder="Alamat Email"
              value={formData.email}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '0.95rem' }}
              required
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem 1rem', transition: 'var(--transition)' }}>
            <Lock size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input
              type="password"
              name="password"
              placeholder="Password (min. 6 karakter)"
              value={formData.password}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '0.95rem' }}
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: '0.5rem',
              padding: '0.9rem',
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'var(--transition)',
              boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
            }}
            disabled={loading}
          >
            {loading ? 'Mendaftarkan Akun...' : 'Daftar Akun'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Sudah punya akun?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
            Login di Sini
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
