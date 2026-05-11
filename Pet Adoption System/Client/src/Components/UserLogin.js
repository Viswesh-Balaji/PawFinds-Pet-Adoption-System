import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import './UserLogin.css';

const UserLogin = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`/user/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store username for UI only
        localStorage.setItem('username', username);
        login(data.token);
        window.location.href = '/pets';
      } else {
        setError(data.message || 'Login failed');
      }
    } catch {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-creative-card">
        <div className="login-creative-left">
          <div className="login-hero-title">PawFinds</div>
          <div className="login-hero-sub">Adopt your next best friend</div>
          <div className="login-badges">
            <span className="login-badge">Dogs</span>
            <span className="login-badge">Cats</span>
            <span className="login-badge">Rabbits</span>
          </div>
          <ul className="login-bullets">
            <li>Secure login</li>
            <li>Instant pet listings</li>
            <li>Submit adoption requests</li>
          </ul>
        </div>

        <div className="login-creative-right">
          <h2 className="login-title">User Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username:</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="error">{error}</p>}

            <button type="submit">Login</button>
          </form>

          <div className="login-footer-note">
            Want admin access? Go to <a href="/admin">Admin Login</a>.
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;

