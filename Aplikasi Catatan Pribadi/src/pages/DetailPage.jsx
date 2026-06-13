import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils';
import parser from 'html-react-parser';
import DeleteButton from '../components/DeleteButton';
import ArchiveButton from '../components/ArchiveButton';
import Loading from '../components/Loading';
import NotFoundPage from './NotFoundPage';
import LocaleContext from '../contexts/LocaleContext';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { locale } = useContext(LocaleContext);

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);
      const { data } = await getNote(id);
      setNote(data);
      setLoading(false);
    }
    fetchNote();
  }, [id]);

  const onDeleteHandler = async (noteId) => {
    await deleteNote(noteId);
    navigate('/');
  };

  const onArchiveHandler = async (noteId) => {
    await archiveNote(noteId);
    navigate('/');
  };

  const onUnarchiveHandler = async (noteId) => {
    await unarchiveNote(noteId);
    navigate('/archives');
  };

  if (loading) {
    return <Loading />;
  }

  if (!note) {
    return <NotFoundPage />;
  }

  return (
    <section className="detail-page">
      <h1 className="detail-page__title">{note.title}</h1>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt, locale)}</p>
      <div className="detail-page__body">
        {parser(note.body)}
      </div>
      <div className="detail-page__action">
        <ArchiveButton
          id={note.id}
          archived={note.archived}
          onArchive={onArchiveHandler}
          onUnarchive={onUnarchiveHandler}
        />
        <DeleteButton id={note.id} onDelete={onDeleteHandler} />
      </div>
    </section>
  );
}

export default DetailPage;
