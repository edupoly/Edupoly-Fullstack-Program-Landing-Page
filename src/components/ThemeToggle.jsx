// ThemeToggle.jsx
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    // Check for saved preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    // Set initial theme
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
      document.documentElement.classList.add('light');
      setIsLightMode(true);
    } else {
      document.documentElement.classList.remove('light');
      setIsLightMode(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isLightMode) {
      // Switch to dark
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
      setIsLightMode(false);
    } else {
      // Switch to light
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
      setIsLightMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
    >
      <div className="theme-toggle-inner">
        <div className={`theme-icon ${isLightMode ? 'active' : ''}`}>
          {isLightMode ? (
            <Moon size={18} className="theme-icon-moon" />
          ) : (
            <Sun size={18} className="theme-icon-sun" />
          )}
        </div>
        <span className="theme-text">
          {isLightMode ? 'Dark' : 'Light'}
        </span>
      </div>
    </button>
  );
}