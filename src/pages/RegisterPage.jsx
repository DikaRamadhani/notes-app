import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useLocale } from '../hooks';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t } = useLocale();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !password) {
      setError(t('required'));
      return;
    }
    if (password.length < 6) {
      setError(t('passwordMin'));
      return;
    }
    if (password !== confirmPassword) {
      setError(t('passwordMismatch'));
      return;
    }
    setLoading(true);
    const result = await register({
      name: name.trim(),
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (result.success) {
      navigate('/login', { replace: true });
    } else {
      setError(result.message || t('error'));
    }
  };

  return (
    <div className="card card--narrow">
      <h1 className="card__title">{t('registerTitle')}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="form__label">
          {t('name')}
          <input
            className="form__input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </label>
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
            autoComplete="new-password"
            required
          />
        </label>
        <label className="form__label">
          {t('confirmPassword')}
          <input
            className="form__input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        {error ? (
          <p className="form__error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? t('loading') : t('register')}
        </button>
      </form>
      <p className="card__footer">
        {t('haveAccount')}{' '}
        <Link to="/login">{t('login')}</Link>
      </p>
    </div>
  );
}
