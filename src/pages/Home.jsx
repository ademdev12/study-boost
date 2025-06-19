import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Home.css';

function Home() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/start-session');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="home-page">
      <header className="hero">
        <div className="hero-content">
          <h1>StudyBoost</h1>
          <p>Transform your studying with personalized tools.</p>
          <button className="cta-btn" onClick={handleGetStarted}>
            Get Started Now
          </button>
        </div>
      </header>
      <section className="features">
        <div className="feature-card">
          <h3>Smart Analytics</h3>
          <p>Track your time and mood by subject with detailed statistics.</p>
        </div>
        <div className="feature-card">
          <h3>Detailed History</h3>
          <p>Review each session sorted by date or duration.</p>
        </div>
        <div className="feature-card">
          <h3>Intuitive Design</h3>
          <p>A modern interface for a smooth experience.</p>
        </div>
      </section>
      <footer className="footer">
        <p>&copy; 2025 StudyBoost. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
