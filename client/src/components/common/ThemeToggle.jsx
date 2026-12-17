import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

/**
 * Tactile 3D theme switcher pill for toggling Light and Dark modes.
 */
export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-3d"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span className={`theme-toggle-icon ${isDark ? 'is-dark' : 'is-light'}`} aria-hidden="true">
        {isDark ? <Moon size={15} /> : <Sun size={15} />}
      </span>
      {!compact && <span className="theme-toggle-label">{isDark ? 'Dark' : 'Light'}</span>}
    </button>
  );
}
