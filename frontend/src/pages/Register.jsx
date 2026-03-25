import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Loader } from 'lucide-react';
import api from '../services/api';

const Register = ({ setUser }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Logistics Officer',
    base: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/auth/register', formData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: '450px' }}>
        <div className="text-center mb-4 flex flex-col items-center">
          <Shield size={48} color="var(--accent)" className="mb-2" />
          <h2>Request Clearance</h2>
          <p className="text-muted">Register New Personnel</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" name="name" className="form-control" 
              value={formData.name} onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" name="email" className="form-control" 
              value={formData.email} onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" name="password" className="form-control" 
              value={formData.password} onChange={handleChange} required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Role</label>
            <select name="role" className="form-control form-select" value={formData.role} onChange={handleChange}>
              <option value="Admin">Admin</option>
              <option value="Commander">Commander</option>
              <option value="Logistics Officer">Logistics Officer</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Assigned Base</label>
            <input 
              type="text" name="base" className="form-control" placeholder="e.g. Alpha Base"
              value={formData.base} onChange={handleChange} required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-block mt-2" disabled={loading}>
            {loading ? <Loader className="spin" size={18} /> : 'Register'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted font-sm">
            Already have access? <Link to="/login">Authenticate (Login)</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
