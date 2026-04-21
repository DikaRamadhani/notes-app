import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MdSearch } from 'react-icons/md';
import { useLocale } from '../hooks';
import { getActiveNotes } from '../utils/api';
import Loading from '../components/Loading';

function formatDate(iso, locale) {
  try {
    return new Date(iso).toLocaleString(locale === 'id' ? 'id-ID' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export default function HomePage() {
  const { t, locale } = useLocale();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getActiveNotes();
      if (!cancelled && res.status === 'success' && Array.isArray(res.data)) {
        setNotes(res.data);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q),
    );
  }, [notes, searchQuery]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="page">
      <h1 className="page__title">{t('activeNotes')}</h1>
      {notes.length > 0 ? (
        <div className="notes-search">
          <MdSearch className="notes-search__icon" aria-hidden />
          <input
            type="search"
            className="notes-search__input"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
            aria-label={t('searchPlaceholder')}
          />
        </div>
      ) : null}
      {notes.length === 0 ? (
        <p className="page__empty">{t('emptyNotes')}</p>
      ) : filteredNotes.length === 0 ? (
        <p className="page__empty">{t('noSearchResults')}</p>
      ) : (
        <ul className="note-list">
          {filteredNotes.map((note) => (
            <li key={note.id}>
              <Link to={`/notes/${note.id}`} className="note-card">
                <span className="note-card__title">{note.title}</span>
                <span className="note-card__meta">
                  {formatDate(note.createdAt, locale)}
                </span>
                <span className="note-card__preview">{note.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
