import { X } from 'lucide-react';

const AssetModal = ({ asset, onClose }) => {
  if (!asset) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="card-title">Asset Details</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="grid grid-cols-2">
          <div>
            <p className="form-label">Name</p>
            <p className="mb-2 font-medium">{asset.name}</p>
          </div>
          <div>
            <p className="form-label">Serial Number</p>
            <p className="mb-2 font-medium">{asset.serialNumber}</p>
          </div>
          <div>
            <p className="form-label">Type</p>
            <p className="mb-2 font-medium">{asset.type}</p>
          </div>
          <div>
            <p className="form-label">Current Base</p>
            <p className="mb-2 font-medium">{asset.currentBase}</p>
          </div>
          <div>
            <p className="form-label">Status</p>
            <p className="mb-2 font-medium">
               <span className={`badge badge-${asset.status === 'Active' ? 'success' : asset.status === 'In Maintenance' ? 'warning' : 'danger'}`}>
                  {asset.status}
               </span>
            </p>
          </div>
          <div>
            <p className="form-label">Value</p>
            <p className="mb-2 font-medium">${asset.value.toLocaleString()}</p>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <p className="form-label">Currently Assigned To</p>
            <p className="mb-2 font-medium">
              {asset.assignedTo ? `${asset.assignedTo.name} (${asset.assignedTo.role}) - ${asset.assignedTo.base}` : 'Unassigned'}
            </p>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AssetModal;
