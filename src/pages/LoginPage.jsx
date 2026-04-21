import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useLocale } from '../hooks';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLocale();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError(t('required'));
      return;
    }
    setLoading(true);
    const result = await login({ email: email.trim(), password });
    setLoading(false);
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.message || t('error'));
    }
  };

  return (
    <div className="card card--narrow">
      <h1 className="card__title">{t('loginTitle')}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="form__label">
          {t('email')}
          <input
            className="form__input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="form__label">
          {t('password')}
          <input
            className="form__input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error ? (
          <p className="form__error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? t('loading') : t('login')}
        </button>
      </form>
      <p className="card__footer">
        {t('noAccount')}{' '}
        <Link to="/register">{t('register')}</Link>
      </p>
    </div>
  );
}
