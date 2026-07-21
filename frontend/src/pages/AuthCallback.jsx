import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const userStr = searchParams.get('user');
    const error = searchParams.get('error');

    if (error) {
      alert('Autentikasi Google gagal: ' + error);
      navigate('/login');
      return;
    }

    if (token && userStr) {
      try {
        const user = JSON.parse(decodeURIComponent(userStr));
        localStorage.setItem('wms_token', token);
        localStorage.setItem('wms_user', JSON.stringify(user));
        window.location.href = '/';
      } catch (err) {
        console.error('Failed to parse user session', err);
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate]);

  return (
    <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ marginBottom: '1rem' }}>Memproses Login Google...</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Mohon tunggu sebentar, Anda sedang didaftarkan ke sistem.</p>
      </div>
    </div>
  );
};

export default AuthCallback;
