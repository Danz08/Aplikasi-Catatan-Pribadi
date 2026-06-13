import React, { useContext } from 'react';
import NoteItem from './NoteItem';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function NoteList({ notes, onDelete, onArchive, onUnarchive, emptyMessage }) {
  const { locale } = useContext(LocaleContext);

  if (notes.length === 0) {
    return (
      <div className="notes-list-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onArchive={onArchive}
          onUnarchive={onUnarchive}
        />
      ))}
    </div>
  );
}

export default NoteList;
