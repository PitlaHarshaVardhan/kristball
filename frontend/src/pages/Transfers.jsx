import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Loader } from 'lucide-react';
import api from '../services/api';

const Transfers = () => {
  const [assets, setAssets] = useState([]);
  const [formData, setFormData] = useState({
    assetId: '',
    toBase: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const { data } = await api.get('/assets');
        // If not Admin, filter by their base, but backend already handles validation
        // We can just show all active assets to select from
        setAssets(data.filter(a => a.status !== 'Decommissioned'));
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
      await api.post('/assets/transfers', formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="card" style={{ width: '100%', maxWidth: '600px' }}>
        <div className="card-header border-b mb-4 pb-2" style={{ borderBottomColor: 'var(--border)' }}>
          <h2 style={{ margin: 0 }} className="flex items-center gap-2">
            <Send size={24} color="var(--primary)" />
            Initiate Asset Transfer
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
                  {asset.name} ({asset.serialNumber}) - Curr: {asset.currentBase}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Destination Base</label>
            <input 
              type="text" 
              name="toBase" 
              className="form-control" 
              placeholder="Enter new base name"
              value={formData.toBase} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="flex justify-between mt-4">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader className="spin" size={18} /> : 'Authorize Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Transfers;
