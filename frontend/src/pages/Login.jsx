import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Loader } from 'lucide-react';
import api from '../services/api';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="text-center mb-4 flex flex-col items-center">
          <Shield size={48} color="var(--accent)" className="mb-2" />
          <h2>Command Login</h2>
          <p className="text-muted">Military Asset Management System</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-block mt-2" disabled={loading}>
            {loading ? <Loader className="spin" size={18} /> : 'Authenticate'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted font-sm">
            No access? <Link to="/register">Request Clearance (Register)</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
