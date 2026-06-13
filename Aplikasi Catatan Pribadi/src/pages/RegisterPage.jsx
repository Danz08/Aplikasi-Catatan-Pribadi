import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function RegisterPage({ onRegister }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert(t.passwordMismatch);
      return;
    }
    onRegister({ name, email, password });
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2 className="auth-card__title">{t.register}</h2>
        <form onSubmit={onSubmitHandler} className="auth-form">
          <div className="input-group">
            <label htmlFor="name">{t.name}</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={onNameChange}
              placeholder={t.name}
              required
            />
          </div>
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
              minLength={6}
            />
          </div>
          <div className="input-group">
            <label htmlFor="confirmPassword">{t.confirmPassword}</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              placeholder={t.confirmPassword}
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="auth-btn">{t.register}</button>
        </form>
        <p className="auth-link">
          {t.hasAccount}{' '}
          <Link to="/login">{t.loginHere}</Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterPage;
