import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Loader } from 'lucide-react';
import api from '../services/api';

const Purchases = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Vehicle',
    serialNumber: '',
    currentBase: '',
    value: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/assets/purchases', formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to purchase asset');
    } finally {
      setLoading(false);
    }
  };

  const assetTypes = ['Vehicle', 'Weapon', 'Communication', 'Medical', 'Supplies'];

  return (
    <div className="flex justify-center">
      <div className="card" style={{ width: '100%', maxWidth: '600px' }}>
        <div className="card-header border-b mb-4 pb-2" style={{ borderBottomColor: 'var(--border)' }}>
          <h2 style={{ margin: 0 }} className="flex items-center gap-2">
            <PlusCircle size={24} color="var(--success)" />
            Acquire New Asset
          </h2>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Asset Name</label>
              <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">Serial Number</label>
              <input type="text" name="serialNumber" className="form-control" value={formData.serialNumber} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">Asset Type</label>
              <select name="type" className="form-control form-select" value={formData.type} onChange={handleChange}>
                {assetTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Destination Base</label>
              <input type="text" name="currentBase" className="form-control" value={formData.currentBase} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">Value (USD)</label>
              <input type="number" name="value" className="form-control" value={formData.value} onChange={handleChange} required min="0" />
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader className="spin" size={18} /> : 'Complete Acquisition'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Purchases;
