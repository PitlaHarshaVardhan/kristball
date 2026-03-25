import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Loader } from 'lucide-react';
import api from '../services/api';

const Assignments = () => {
  const [assets, setAssets] = useState([]);
  const [formData, setFormData] = useState({
    assetId: '',
    assignedToId: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // In a real app we would have a GET /api/users endpoint.
  // For simplicity since we don't have a users list endpoint, 
  // We'll just ask for the User ID text string.
  
  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const { data } = await api.get('/assets');
        setAssets(data.filter(a => a.status === 'Active'));
      } catch (error) {
        console.error('Error fetching assets:', error);
      }
    };
    fetchAssets();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/assets/assignments', formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Assignment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="card" style={{ width: '100%', maxWidth: '600px' }}>
        <div className="card-header border-b mb-4 pb-2" style={{ borderBottomColor: 'var(--border)' }}>
          <h2 style={{ margin: 0 }} className="flex items-center gap-2">
            <Users size={24} color="var(--info)" />
            Assign Asset to Personnel
          </h2>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Asset</label>
            <select name="assetId" className="form-control form-select" value={formData.assetId} onChange={handleChange} required>
              <option value="">-- Choose Asset --</option>
              {assets.map(asset => (
                <option key={asset._id} value={asset._id}>
                  {asset.name} ({asset.serialNumber})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Personnel ID (User ID)</label>
            <input 
              type="text" 
              name="assignedToId" 
              className="form-control" 
              placeholder="Enter User Details/ID"
              value={formData.assignedToId} 
              onChange={handleChange} 
              required 
            />
            <p className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>
              * Must be a valid MongoDB User ID from registered personnel.
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">Assignment Notes</label>
            <textarea 
              name="notes" 
              className="form-control" 
              placeholder="e.g. Field mission Delta, duration 3 weeks"
              value={formData.notes} 
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>

          <div className="flex justify-between mt-4">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader className="spin" size={18} /> : 'Confirm Assignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Assignments;
