import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function NotFoundPage() {
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  return (
    <section className="not-found-page">
      <h1 className="not-found-page__title">404</h1>
      <p className="not-found-page__description">
        {t.notFound}
      </p>
      <Link to="/" className="not-found-page__link">
        {t.backToHome}
      </Link>
    </section>
  );
}

export default NotFoundPage;
