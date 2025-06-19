import { useState } from 'react';
import { FaBook, FaSmile } from 'react-icons/fa';
import './SessionForm.css';

function SessionForm({ onStart }) {
  const [subject, setSubject] = useState('');
  const [mood, setMood] = useState('😊');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (subject.trim() && mood) {
      onStart({ subject: subject.trim(), mood });
      setSubject('');
    }
  };

  return (
    <form className="session-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label><FaBook /> Subject:</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Math, React..."
          required
        />
      </div>
      <div className="form-group">
        <label><FaSmile /> Mood:</label>
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          required
        >
          <option value="😊">😊 Happy</option>
          <option value="👍">👍 Motivated</option>
          <option value="👎">👎 Tired</option>
        </select>
      </div>
      <button type="submit" className="btn">
        Start
      </button>
    </form>
  );
}

export default SessionForm;
