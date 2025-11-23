import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useAuth } from '../context/AuthContext';
import { FaMoon, FaSun, FaSignOutAlt } from 'react-icons/fa';

const Header = () => {
  const { difficulty, timer } = useGame();
  const { currentUser, logout } = useAuth();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference or saved preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  // Format timer
  const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="flex justify-between items-center w-full max-w-7xl mx-auto py-4 px-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Sudoku</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{difficulty} Level</p>
      </div>
      <div className="flex items-center gap-4">
        {currentUser && (
          <div className="hidden sm:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md">
            <span className="text-sm text-gray-600 dark:text-gray-400">👤</span>
            <span className="text-sm font-medium text-gray-800 dark:text-white">{currentUser}</span>
          </div>
        )}
        <div className="text-xl font-mono text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md">
            {formatTime(timer)}
        </div>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-yellow-400 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          {isDark ? <FaSun /> : <FaMoon />}
        </button>
        {currentUser && (
          <button 
            onClick={logout}
            className="p-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
            title="Logout"
          >
            <FaSignOutAlt />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
