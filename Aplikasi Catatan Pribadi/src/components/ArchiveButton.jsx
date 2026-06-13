import React, { useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function ArchiveButton({ id, archived, onArchive, onUnarchive }) {
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  if (archived) {
    return (
      <button
        className="action-btn action-btn--unarchive"
        type="button"
        title={t.unarchiveAction}
        onClick={() => onUnarchive(id)}
      >
        📤
      </button>
    );
  }

  return (
    <button
      className="action-btn action-btn--archive"
      type="button"
      title={t.archiveAction}
      onClick={() => onArchive(id)}
    >
      📥
    </button>
  );
}

export default ArchiveButton;
