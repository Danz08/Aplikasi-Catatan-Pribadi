import React, { useState, useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';
import { content } from '../utils';

const TITLE_MAX_LENGTH = 50;

function NoteInput({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { locale } = useContext(LocaleContext);
  const t = content[locale];

  const onTitleChange = (e) => {
    if (e.target.value.length <= TITLE_MAX_LENGTH) {
      setTitle(e.target.value);
    }
  };

  const onBodyInput = (e) => {
    setBody(e.target.innerHTML);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '' || body.trim() === '') {
      return;
    }
    onAddNote({ title, body });
  };

  return (
    <form className="add-new-page__input" onSubmit={onSubmit}>
      <p className="add-new-page__input__char-count">
        {t.charRemaining}: <span>{TITLE_MAX_LENGTH - title.length}</span>
      </p>
      <input
        className="add-new-page__input__title"
        type="text"
        placeholder={t.titlePlaceholder}
        value={title}
        onChange={onTitleChange}
      />
      <div
        className="add-new-page__input__body"
        data-placeholder={t.bodyPlaceholder}
        contentEditable
        onInput={onBodyInput}
      />
      <div className="add-new-page__action">
        <button className="action" type="submit" title={t.save}>
          ✔️
        </button>
      </div>
    </form>
  );
}

export default NoteInput;
