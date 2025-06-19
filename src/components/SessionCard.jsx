import { FaBook, FaSmile, FaClock, FaCalendar } from 'react-icons/fa';
import './SessionCard.css';

function SessionCard({ session }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  };

  return (
    <div className="session-card">
      <p><strong><FaBook /></strong> Subject: {session.subject}</p>
      <p><strong><FaSmile /></strong> Mood: {session.mood}</p>
      <p><strong><FaClock /></strong> Duration: {formatTime(session.duration)}</p>
      <p><strong><FaCalendar /></strong> Date: {formatDate(session.endTime)}</p>
    </div>
  );
}

export default SessionCard;
