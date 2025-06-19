import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = localStorage.getItem('user');
    if (loggedUser) {
      try {
        const parsedUser = JSON.parse(loggedUser);
        if (parsedUser && parsedUser.username) {
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        localStorage.removeItem('user'); 
      }
    }
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (!users['admin']) {
      localStorage.setItem('users', JSON.stringify({ admin: 'password' }));
    }
  }, []);

  const login = (username, password) => {
    if (!username || !password) {
      return { success: false, message: 'Please fill in all fields.' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username] && users[username] === password) {
      const userData = { username };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    }
    return { success: false, message: 'Incorrect username or password.' };
  };

  const register = (username, password, confirmPassword) => {
    if (!username || !password || !confirmPassword) {
      return { success: false, message: 'Please fill in all fields.' };
    }

    if (password !== confirmPassword) {
      return { success: false, message: 'Passwords do not match.' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username]) {
      return { success: false, message: 'This username already exists.' };
    }

    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));
    const userData = { username };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
