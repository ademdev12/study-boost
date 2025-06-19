import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (isRegister) {
      const result = register(username, password, confirmPassword);
      if (result.success) {
        navigate('/start-session');
      } else {
        setError(result.message);
      }
    } else {
      const result = login(username, password);
      if (result.success) {
        navigate('/start-session');
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="page login-page">
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. admin"
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
        </div>
        {isRegister && (
          <div className="form-group">
            <label>Confirm Password:</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
            />
          </div>
        )}
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn">
          {isRegister ? 'Sign Up' : 'Login'}
        </button>
        <button
          type="button"
          className="toggle-btn"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? 'Switch to Login' : 'Switch to Sign Up'}
        </button>
      </form>
    </div>
  );
}

export default Login;
