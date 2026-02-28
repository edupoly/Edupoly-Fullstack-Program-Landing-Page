// ThemeToggle.jsx

// Importing required React hooks
import { useState, useEffect } from 'react';

// Importing icons for UI (sun = light mode, moon = dark mode)
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  // State to track whether light mode is active or not
  const [isLightMode, setIsLightMode] = useState(false);

  // Runs only once when component mounts
  useEffect(() => {
    // Get saved theme from browser storage (if user already selected before)
    const savedTheme = localStorage.getItem('theme');

    // Check user's system preference (light/dark mode)
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    // Decide initial theme
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
      // Apply light theme
      document.documentElement.classList.add('light');
      setIsLightMode(true);
    } else {
      // Apply dark theme (default)
      document.documentElement.classList.remove('light');
      setIsLightMode(false);
    }
  }, []);

  // Function to toggle between light and dark mode
  const toggleTheme = () => {
    if (isLightMode) {
      // Currently light → switch to dark
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark'); // Save preference
      setIsLightMode(false);
    } else {
      // Currently dark → switch to light
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light'); // Save preference
      setIsLightMode(true);
    }
  };

  return (
    // Button that triggers theme change
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      // Accessibility label for screen readers
      aria-label={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
    >
      <div className="theme-toggle-inner">

        {/* Icon container */}
        <div className={`theme-icon ${isLightMode ? 'active' : ''}`}>

          {/* Conditional rendering of icon */}
          {isLightMode ? (
            // Show moon when light mode is active (means switching to dark)
            <Moon size={18} className="theme-icon-moon" />
          ) : (
            // Show sun when dark mode is active (means switching to light)
            <Sun size={18} className="theme-icon-sun" />
          )}
        </div>

        {/* Text label */}
        <span className="theme-text">
          {isLightMode ? 'Dark' : 'Light'}
        </span>
      </div>
    </button>
  );
}