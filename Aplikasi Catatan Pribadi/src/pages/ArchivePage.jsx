import React, { useState, useEffect, useMemo, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/network-data';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const { data } = await getArchivedNotes();
      setNotes(data);
      setLoading(false);
    }
    fetchNotes();
  }, []);

  const onKeywordChange = (newKeyword) => {
    setSearchParams(newKeyword ? { keyword: newKeyword } : {});
  };

  const onDeleteHandler = async (id) => {
    await deleteNote(id);
    const { data } = await getArchivedNotes();
    setNotes(data);
  };

  const onUnarchiveHandler = async (id) => {
    await unarchiveNote(id);
    const { data } = await getArchivedNotes();
    setNotes(data);
  };

  const filteredNotes = useMemo(() => {
    if (!keyword) return notes;
    return notes.filter((note) =>
      note.title.toLowerCase().includes(keyword.toLowerCase()),
    );
  }, [notes, keyword]);

  if (loading) {
    return <Loading />;
  }

  return (
    <section>
      <h2>{t.archivedNotes}</h2>
      <SearchBar keyword={keyword} onKeywordChange={onKeywordChange} />
      <NoteList
        notes={filteredNotes}
        onDelete={onDeleteHandler}
        onUnarchive={onUnarchiveHandler}
        emptyMessage={t.emptyArchive}
      />
    </section>
  );
}

export default ArchivePage;
