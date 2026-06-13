import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import NoteInput from '../components/NoteInput';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function AddNotePage() {
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  const onAddNoteHandler = async ({ title, body }) => {
    await addNote({ title, body });
    navigate('/');
  };

  return (
    <section>
      <h2>{t.addNote}</h2>
      <NoteInput onAddNote={onAddNoteHandler} />
    </section>
  );
}

export default AddNotePage;
