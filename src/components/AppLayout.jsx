import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth, useLocale } from '../hooks';
import ThemeToggle from './ThemeToggle';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { t, locale, toggleLocale } = useLocale();

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-brand">
          {t('appTitle')}
        </Link>
        <nav className="app-nav" aria-label="Main">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `app-nav__link${isActive ? ' active' : ''}`
            }
          >
            {t('activeNotes')}
          </NavLink>
          <NavLink
            to="/archived"
            className={({ isActive }) =>
              `app-nav__link${isActive ? ' active' : ''}`
            }
          >
            {t('archivedNotes')}
          </NavLink>
          <NavLink
            to="/notes/new"
            className={({ isActive }) =>
              `app-nav__link app-nav__link--cta${isActive ? ' active' : ''}`
            }
          >
            {t('addNote')}
          </NavLink>
        </nav>
        <div className="app-toolbar">
          <span className="app-user" title={user?.email}>
            {user?.name || user?.email}
          </span>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={toggleLocale}
            aria-label={t('language')}
          >
            {locale === 'id' ? 'English' : 'Indonesia'}
          </button>
          <ThemeToggle />
          <button type="button" className="btn btn--outline" onClick={logout}>
            {t('logout')}
          </button>
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
