import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import SessionForm from '../components/SessionForm';
import Timer from '../components/Timer';
import './StartSession.css';

function StartSession() {
  console.log('Rendering StartSession');
  const [session, setSession] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleStart = (data) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSession({ ...data, startTime: Date.now() });
  };

  const handleStop = (seconds) => {
    if (!user) {
      navigate('/login');
      return;
    }
    const newSession = {
      ...session,
      username: user.username, 
      duration: seconds,
      endTime: Date.now(),
    };
    const sessions = JSON.parse(localStorage.getItem('sessions') || '[]');
    sessions.push(newSession);
    localStorage.setItem('sessions', JSON.stringify(sessions));
    console.log('Session saved:', newSession);
    setSession(null);
  };

  return (
    <div className="page">
      <h2>Start a Session</h2>
      {!session ? (
        <SessionForm onStart={handleStart} />
      ) : (
        <Timer isActive={true} onStop={handleStop} />
      )}
    </div>
  );
}

export default StartSession;
