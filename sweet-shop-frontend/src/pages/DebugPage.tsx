import React, { useState } from 'react';

const DebugPage: React.FC = () => {
  const [apiStatus, setApiStatus] = useState<string>('Not tested');
  const [authStatus, setAuthStatus] = useState<string>('Not tested');
  const [error, setError] = useState<string>('');

  const testAPI = async () => {
    try {
      setApiStatus('Testing...');
      const response = await fetch('http://localhost:8081/health');
      const data = await response.json();
      setApiStatus(`API is working! Status: ${data.status}`);
      setError('');
    } catch (err: any) {
      setApiStatus('API test failed');
      setError(err.message);
    }
  };

  const testAuth = async () => {
    try {
      setAuthStatus('Testing login...');
      const response = await fetch('http://localhost:8081/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@sweetshop.com',
          password: 'admin123'
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        setAuthStatus(`Auth working! Token received`);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        setAuthStatus('Auth failed - Invalid credentials');
      }
    } catch (err: any) {
      setAuthStatus('Auth test failed');
      setError(err.message);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f9fafb',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        padding: '24px'
      }}>
        <h1 style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          textAlign: 'center', 
          marginBottom: '24px',
          color: '#111827'
        }}>
          🍭 Sweet Shop Debug
        </h1>
        
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
            Frontend Status
          </h2>
          <p style={{ color: '#059669', marginBottom: '4px' }}>✅ React app is loading correctly</p>
          <p style={{ color: '#059669', marginBottom: '4px' }}>✅ Components are rendering</p>
          <p style={{ color: '#059669', marginBottom: '4px' }}>✅ TypeScript compilation successful</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
            API Connection Test
          </h2>
          <p style={{ marginBottom: '8px', color: '#6b7280' }}>
            Status: <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '2px 4px', borderRadius: '4px' }}>{apiStatus}</span>
          </p>
          {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '8px' }}>Error: {error}</p>}
          <button 
            onClick={testAPI}
            style={{
              width: '100%',
              backgroundColor: '#f3770a',
              color: 'white',
              fontWeight: '600',
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              marginBottom: '8px'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e45c00'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f3770a'}
          >
            Test API Connection
          </button>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
            Authentication Test
          </h2>
          <p style={{ marginBottom: '8px', color: '#6b7280' }}>
            Status: <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '2px 4px', borderRadius: '4px' }}>{authStatus}</span>
          </p>
          <button 
            onClick={testAuth}
            style={{
              width: '100%',
              backgroundColor: '#10b981',
              color: 'white',
              fontWeight: '600',
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              marginBottom: '8px'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#059669'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
          >
            Test Login (admin@sweetshop.com)
          </button>
        </div>

        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
            Navigation
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a 
              href="/login" 
              style={{
                display: 'block',
                textAlign: 'center',
                backgroundColor: '#e5e7eb',
                color: '#374151',
                fontWeight: '600',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
            >
              Go to Login Page
            </a>
            <a 
              href="/register" 
              style={{
                display: 'block',
                textAlign: 'center',
                backgroundColor: '#e5e7eb',
                color: '#374151',
                fontWeight: '600',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
            >
              Go to Register Page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugPage;