import { useState, useEffect } from 'react';
import { FaClock } from 'react-icons/fa';
import './Timer.css';

function Timer({ isActive, onStop }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer">
      <h3><FaClock /> Time: {formatTime()}</h3>
      {isActive && (
        <button className="btn" onClick={() => onStop(seconds)}>
          Finish
        </button>
      )}
    </div>
  );
}

export default Timer;
