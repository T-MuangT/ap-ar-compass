import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../api/services';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(form);
      const token = response?.data?.access_token || response?.data?.token || 'demo-token';
      localStorage.setItem('access_token', token);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.detail || 'Login failed. Please check the backend route.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card card" onSubmit={handleSubmit}>
        <div className="login-brand-block">
          <img src="/logo-ar-ap-compass.png" alt="AR/AP Compass Logo" className="login-brand-logo" />
          <div>
            <h1>AR/AP Compass</h1>
            <p>Agentic AI system for account management (AP/AR)</p>
          </div>
        </div>

        <label>
          Username or email
          <input
            value={form.username}
            onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            placeholder="finance.manager"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="••••••••"
          />
        </label>

        {error ? <div className="error-box">{error}</div> : null}
        <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </div>
  );
}
