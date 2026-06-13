import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import {
  getAccessToken,
  putAccessToken,
  getUserLogged,
  login,
  register,
} from './utils/network-data';
import { content } from './utils';
import ThemeContext from './contexts/ThemeContext';
import LocaleContext from './contexts/LocaleContext';
import Header from './components/Header';
import Loading from './components/Loading';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import DetailPage from './pages/DetailPage';
import AddNotePage from './pages/AddNotePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('locale') || 'id';
  });

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prevLocale) => {
      const newLocale = prevLocale === 'id' ? 'en' : 'id';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  }, []);

  const themeContextValue = useMemo(() => ({
    theme,
    toggleTheme,
  }), [theme, toggleTheme]);

  const localeContextValue = useMemo(() => ({
    locale,
    toggleLocale,
  }), [locale, toggleLocale]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    async function fetchUser() {
      const accessToken = getAccessToken();
      if (accessToken) {
        const { error, data } = await getUserLogged();
        if (!error) {
          setAuthedUser(data);
        }
      }
      setInitializing(false);
    }
    fetchUser();
  }, []);

  const onLoginHandler = async ({ email, password }) => {
    const { error, data } = await login({ email, password });
    if (!error) {
      putAccessToken(data.accessToken);
      const { data: userData } = await getUserLogged();
      setAuthedUser(userData);
      navigate('/');
    } else {
      const t = content[locale];
      alert(t.loginFail);
    }
  };

  const onRegisterHandler = async ({ name, email, password }) => {
    const { error } = await register({ name, email, password });
    const t = content[locale];
    if (!error) {
      alert(t.registerSuccess);
      navigate('/login');
    } else {
      alert(t.registerFail);
    }
  };

  const onLogoutHandler = () => {
    setAuthedUser(null);
    putAccessToken('');
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  if (initializing) {
    return (
      <ThemeContext.Provider value={themeContextValue}>
        <LocaleContext.Provider value={localeContextValue}>
          <div className="app-container">
            <Loading />
          </div>
        </LocaleContext.Provider>
      </ThemeContext.Provider>
    );
  }

  if (!authedUser) {
    return (
      <ThemeContext.Provider value={themeContextValue}>
        <LocaleContext.Provider value={localeContextValue}>
          <div className="app-container">
            <Header authedUser={null} onLogout={onLogoutHandler} />
            <main>
              <Routes>
                <Route
                  path="/login"
                  element={<LoginPage onLogin={onLoginHandler} />}
                />
                <Route
                  path="/register"
                  element={<RegisterPage onRegister={onRegisterHandler} />}
                />
                <Route
                  path="*"
                  element={<LoginPage onLogin={onLoginHandler} />}
                />
              </Routes>
            </main>
          </div>
        </LocaleContext.Provider>
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <LocaleContext.Provider value={localeContextValue}>
        <div className="app-container">
          <Header authedUser={authedUser} onLogout={onLogoutHandler} />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/archives" element={<ArchivePage />} />
              <Route path="/notes/new" element={<AddNotePage />} />
              <Route path="/notes/:id" element={<DetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;
