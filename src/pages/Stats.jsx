import { useState, useEffect, useContext } from 'react';
import { FaClock, FaList, FaHourglassHalf, FaSmile, FaBook } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import SubjectPieChart from '../components/SubjectPieChart';
import { formatTime } from '../utils/formatTime';
import './Stats.css';

function Stats() {
  console.log('Rendering Stats');
  const { user } = useContext(AuthContext);
  const [totalTime, setTotalTime] = useState(0);
  const [averageMood, setAverageMood] = useState('');
  const [pieData, setPieData] = useState([]);
  const [totalSessions, setTotalSessions] = useState(0);
  const [averageSessionTime, setAverageSessionTime] = useState(0);
  const [topSubject, setTopSubject] = useState('');

  useEffect(() => {
    if (!user) return;

    try {
      const allSessions = JSON.parse(localStorage.getItem('sessions') || '[]');
      const sessions = allSessions.filter(session => session.username === user.username);

      setTotalSessions(sessions.length);

      const total = sessions.reduce((sum, session) => sum + session.duration, 0);
      setTotalTime(total);

      const avgTime = sessions.length > 0 ? total / sessions.length : 0;
      setAverageSessionTime(avgTime);

      const moodCounts = sessions.reduce((acc, session) => {
        acc[session.mood] = (acc[session.mood] || 0) + 1;
        return acc;
      }, {});
      const mostCommonMood = Object.keys(moodCounts).reduce(
        (a, b) => (moodCounts[a] > moodCounts[b] ? a : b),
        ''
      );
      setAverageMood(mostCommonMood);

      const subjectTimes = sessions.reduce((acc, session) => {
        acc[session.subject] = (acc[session.subject] || 0) + session.duration;
        return acc;
      }, {});
      const pieChartData = Object.entries(subjectTimes).map(([name, value]) => ({
        name,
        value,
      }));
      setPieData(pieChartData);

      const top = Object.entries(subjectTimes).reduce(
        (a, b) => (b[1] > a[1] ? b : a),
        ['', 0]
      );
      setTopSubject(top[0] || '');
    } catch (error) {
      console.error('Error in Stats useEffect:', error);
    }
  }, [user]);

  return (
    <div className="page stats-page">
      <h2>Statistics</h2>
      {totalSessions === 0 ? (
        <p className="no-data">No sessions recorded.</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <FaClock className="stat-icon" />
              <h3>Total Time</h3>
            </div>
            <p>{formatTime(totalTime)}</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <FaList className="stat-icon" />
              <h3>Number of Sessions</h3>
            </div>
            <p>{totalSessions}</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <FaHourglassHalf className="stat-icon" />
              <h3>Average Duration</h3>
            </div>
            <p>{formatTime(averageSessionTime)}</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <FaSmile className="stat-icon" />
              <h3>Average Mood</h3>
            </div>
            <p>{averageMood}</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <FaBook className="stat-icon" />
              <h3>Top Subject</h3>
            </div>
            <p>{topSubject || 'None'}</p>
          </div>
          <div className="stat-card chart-card">
            <SubjectPieChart data={pieData} totalTime={totalTime} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Stats;
