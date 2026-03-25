import { useState, useEffect } from 'react';
import { ShieldAlert, Activity, CreditCard, Send, Search } from 'lucide-react';
import api from '../services/api';
import AssetModal from '../components/AssetModal';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const [{ data: summaryData }, { data: assetsData }] = await Promise.all([
        api.get('/assets/summary'),
        api.get('/assets')
      ]);
      setSummary(summaryData);
      setAssets(assetsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.currentBase.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-center mt-4">Loading Command Center...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 style={{ margin: 0 }}>Command Center</h1>
          <p className="text-muted">Overview of all active military assets globally.</p>
        </div>
      </div>

      <div className="grid grid-cols-4 mb-4">
        <div className="card">
          <div className="card-header">
            <p className="text-muted" style={{ margin: 0 }}>Total Assets</p>
            <ShieldAlert size={20} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>{summary?.totalAssets || 0}</h2>
        </div>
        <div className="card">
          <div className="card-header">
            <p className="text-muted" style={{ margin: 0 }}>Total Value</p>
            <CreditCard size={20} color="var(--success)" />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>${(summary?.totalValue || 0).toLocaleString()}</h2>
        </div>
        <div className="card">
          <div className="card-header">
            <p className="text-muted" style={{ margin: 0 }}>Active</p>
            <Activity size={20} color="var(--info)" />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>
            {summary?.statusCounts.find(s => s._id === 'Active')?.count || 0}
          </h2>
        </div>
        <div className="card">
          <div className="card-header">
            <p className="text-muted" style={{ margin: 0 }}>In Maintenance</p>
            <Send size={20} color="var(--warning)" />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>
            {summary?.statusCounts.find(s => s._id === 'In Maintenance')?.count || 0}
          </h2>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header">
          <h3 style={{ margin: 0 }}>Asset Registry</h3>
          <div className="flex items-center gap-2">
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search assets..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '300px' }}
              />
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Serial No.</th>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Base</th>
                <th>Assigned To</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map(asset => (
                <tr key={asset._id}>
                  <td className="font-medium">{asset.serialNumber}</td>
                  <td>{asset.name}</td>
                  <td>{asset.type}</td>
                  <td>
                    <span className={`badge badge-${asset.status === 'Active' ? 'success' : asset.status === 'In Maintenance' ? 'warning' : 'danger'}`}>
                      {asset.status}
                    </span>
                  </td>
                  <td>{asset.currentBase}</td>
                  <td>{asset.assignedTo ? asset.assignedTo.name : <span className="text-muted">Unassigned</span>}</td>
                  <td>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }} onClick={() => setSelectedAsset(asset)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {filteredAssets.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">No assets found matching criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAsset && <AssetModal asset={selectedAsset} onClose={() => setSelectedAsset(null)} />}
    </div>
  );
};

export default Dashboard;
