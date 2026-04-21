import { Link, Outlet } from 'react-router-dom';
import { useLocale } from '../hooks';
import ThemeToggle from './ThemeToggle';

export default function AuthLayout() {
  const { t, locale, toggleLocale } = useLocale();

  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Link to="/login" className="app-brand">
          {t('appTitle')}
        </Link>
        <div className="app-toolbar">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={toggleLocale}
            aria-label={t('language')}
          >
            {locale === 'id' ? 'English' : 'Indonesia'}
          </button>
          <ThemeToggle />
        </div>
      </header>
      <main className="auth-main">
        <Outlet />
      </main>
    </div>
  );
}
