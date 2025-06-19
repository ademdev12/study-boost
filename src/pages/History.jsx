import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import SessionCard from '../components/SessionCard';
import './History.css';

function History() {
  const { user } = useContext(AuthContext);
  const [sessions, setSessions] = useState([]);
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    if (!user) return;

    try {
      const storedSessions = JSON.parse(localStorage.getItem('sessions') || '[]');
      const userSessions = storedSessions.filter(session => session.username === user.username);
      setSessions(userSessions);
    } catch (error) {
      console.error('Error loading sessions:', error);
    }
  }, [user]);

  const handleSort = (type) => {
    setSortBy(type);
    const sorted = [...sessions].sort((a, b) => {
      if (type === 'date') {
        return b.endTime - a.endTime;
      } else {
        return b.duration - a.duration;
      }
    });
    setSessions(sorted);
  };

  return (
    <div className="page">
      <h2>Session History</h2>
      <div className="sort-controls">
        <label>Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => handleSort(e.target.value)}
        >
          <option value="date">Date (recent)</option>
          <option value="duration">Duration (longest)</option>
        </select>
      </div>
      {sessions.length === 0 ? (
        <p className="no-sessions">No sessions recorded.</p>
      ) : (
        <div className="sessions-list">
          {sessions.map((session, index) => (
            <SessionCard key={index} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
