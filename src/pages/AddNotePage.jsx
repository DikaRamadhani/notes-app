import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLocale } from '../hooks';
import { addNote } from '../utils/api';

export default function AddNotePage() {
  const navigate = useNavigate();
  const { t } = useLocale();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !body.trim()) {
      setError(t('required'));
      return;
    }
    setLoading(true);
    const res = await addNote({ title: title.trim(), body: body.trim() });
    setLoading(false);
    if (res.status === 'success' && res.data?.id) {
      navigate(`/notes/${res.data.id}`, { replace: true });
    } else {
      setError(res.message || t('error'));
    }
  };

  return (
    <div className="page">
      <div className="page__head">
        <Link to="/" className="btn btn--ghost">
          ← {t('back')}
        </Link>
        <h1 className="page__title">{t('addNote')}</h1>
      </div>
      <form className="form form--wide" onSubmit={handleSubmit}>
        <label className="form__label">
          {t('title')}
          <input
            className="form__input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <label className="form__label">
          {t('body')}
          <textarea
            className="form__textarea"
            rows={10}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </label>
        {error ? (
          <p className="form__error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? t('loading') : t('save')}
        </button>
      </form>
    </div>
  );
}
