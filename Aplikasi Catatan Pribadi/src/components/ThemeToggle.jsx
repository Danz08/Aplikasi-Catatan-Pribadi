import React from 'react';

function ThemeToggle({ theme, toggleTheme, text }) {
  return (
    <button
      className="toggle-btn"
      type="button"
      onClick={toggleTheme}
      title={text}
      aria-label={text}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
