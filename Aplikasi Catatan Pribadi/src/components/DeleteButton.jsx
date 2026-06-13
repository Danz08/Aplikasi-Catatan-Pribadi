import React, { useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function DeleteButton({ id, onDelete }) {
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  return (
    <button
      className="action-btn action-btn--delete"
      type="button"
      title={t.delete}
      onClick={() => onDelete(id)}
    >
      🗑️
    </button>
  );
}

export default DeleteButton;
