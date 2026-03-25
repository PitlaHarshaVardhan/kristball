import { Link, useLocation } from 'react-router-dom';
import { Shield, LogOut, Activity, ShoppingCart, Send, Users } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: <Activity size={18} /> },
    { name: 'Purchases', path: '/purchases', icon: <ShoppingCart size={18} />, roles: ['Admin', 'Commander', 'Logistics Officer'] },
    { name: 'Transfers', path: '/transfers', icon: <Send size={18} />, roles: ['Admin', 'Commander', 'Logistics Officer'] },
    { name: 'Assignments', path: '/assignments', icon: <Users size={18} />, roles: ['Admin', 'Commander'] },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <Shield size={24} color="var(--accent)" />
        MAMS
      </Link>
      
      <div className="nav-links">
        {navLinks.map((link) => {
          if (link.roles && !link.roles.includes(user.role)) return null;
          
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`nav-item flex items-center gap-2 ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              {link.name}
            </Link>
          );
        })}
      </div>

      <div className="nav-user">
        <span className="user-badge">{user.role}</span>
        <span className="text-muted">{user.name} ({user.base})</span>
        <button onClick={onLogout} className="btn-outline flex items-center gap-2" style={{ padding: '0.4rem 0.8rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
