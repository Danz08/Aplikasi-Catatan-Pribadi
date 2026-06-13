import React from 'react';

function LocaleToggle({ locale, toggleLocale }) {
  return (
    <button
      className="toggle-btn"
      type="button"
      onClick={toggleLocale}
      title={locale === 'id' ? 'English' : 'Indonesia'}
      aria-label="Toggle language"
    >
      {locale === 'id' ? 'EN' : 'ID'}
    </button>
  );
}

export default LocaleToggle;
