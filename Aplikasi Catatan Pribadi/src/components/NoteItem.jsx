import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';
import parser from 'html-react-parser';
import DeleteButton from './DeleteButton';
import ArchiveButton from './ArchiveButton';
import LocaleContext from '../contexts/LocaleContext';

function NoteItem({ note, onDelete, onArchive, onUnarchive }) {
  const { locale } = useContext(LocaleContext);

  return (
    <article className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${note.id}`}>{note.title}</Link>
      </h3>
      <p className="note-item__createdAt">{showFormattedDate(note.createdAt, locale)}</p>
      <div className="note-item__body">
        {parser(note.body)}
      </div>
      <div className="note-item__actions">
        <DeleteButton id={note.id} onDelete={onDelete} />
        <ArchiveButton
          id={note.id}
          archived={note.archived}
          onArchive={onArchive}
          onUnarchive={onUnarchive}
        />
      </div>
    </article>
  );
}

export default NoteItem;
