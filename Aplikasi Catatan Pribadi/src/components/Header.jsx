import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import LocaleToggle from './LocaleToggle';
import ThemeContext from '../contexts/ThemeContext';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function Header({ authedUser, onLogout }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale } = useContext(LocaleContext);
  const location = useLocation();
  const t = content[locale];

  return (
    <header>
      <h1>
        <Link to="/" style={{ textDecoration: 'none' }}>
          📝 {t.appTitle}
        </Link>
      </h1>
      {authedUser && (
        <nav className="navigation">
          <ul>
            <li>
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' ? 'nav-link--active' : ''}`}
              >
                {t.notes}
              </Link>
            </li>
            <li>
              <Link
                to="/archives"
                className={`nav-link ${location.pathname === '/archives' ? 'nav-link--active' : ''}`}
              >
                {t.archive}
              </Link>
            </li>
          </ul>
        </nav>
      )}
      <div className="header-actions">
        <ThemeToggle
          theme={theme}
          toggleTheme={toggleTheme}
          text={theme === 'dark' ? t.lightMode : t.darkMode}
        />
        <LocaleToggle locale={locale} toggleLocale={toggleLocale} />
        {authedUser && (
          <button
            className="logout-btn"
            type="button"
            onClick={onLogout}
            title={t.logout}
          >
            {authedUser.name} 🚪
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
