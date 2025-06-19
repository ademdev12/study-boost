import { FaClock, FaSmile } from 'react-icons/fa';
import './StatsBlock.css';

function StatsBlock({ totalTime, averageMood }) {
  const formatTotalTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  return (
    <div className="stats-block">
      <div className="stat-item">
        <h3><FaClock /> Total Time</h3>
        <p>{totalTime > 0 ? formatTotalTime(totalTime) : '0m'}</p>
      </div>
      <div className="stat-item">
        <h3><FaSmile /> Average Mood</h3>
        <p>{averageMood || 'No data'}</p>
      </div>
    </div>
  );
}

export default StatsBlock;
