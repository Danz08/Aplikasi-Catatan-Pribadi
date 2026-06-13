import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function LoginPage({ onLogin }) {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  const onSubmitHandler = (e) => {
    e.preventDefault();
    onLogin({ email, password });
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2 className="auth-card__title">{t.login}</h2>
        <form onSubmit={onSubmitHandler} className="auth-form">
          <div className="input-group">
            <label htmlFor="email">{t.email}</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={onEmailChange}
              placeholder={t.email}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">{t.password}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={onPasswordChange}
              placeholder={t.password}
              required
            />
          </div>
          <button type="submit" className="auth-btn">{t.login}</button>
        </form>
        <p className="auth-link">
          {t.noAccount}{' '}
          <Link to="/register">{t.registerHere}</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
