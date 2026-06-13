import React, { useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function SearchBar({ keyword, onKeywordChange }) {
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={t.searchPlaceholder}
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
