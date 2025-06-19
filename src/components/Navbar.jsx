import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    logout(); 
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="logo">StudyBoost</span>
      </div>
      <div className="navbar-links">
        {user ? (
          <>
            <button className="nav-btn" onClick={() => navigate('/start-session')}>
              Start
            </button>
            <button className="nav-btn" onClick={() => navigate('/history')}>
              History
            </button>
            <button className="nav-btn" onClick={() => navigate('/stats')}>
              Stats
            </button>
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button className="nav-btn login-btn" onClick={handleLogin}>
            Login
          </button>
        )}
      </div>
      <div className="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
