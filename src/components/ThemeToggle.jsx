import { MdDarkMode, MdLightMode } from 'react-icons/md';
import { useLocale, useTheme } from '../hooks';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();

  return (
    <button
      type="button"
      className="btn btn--ghost theme-toggle"
      onClick={toggleTheme}
      title={t('toggleTheme')}
      aria-label={theme === 'dark' ? t('themeLight') : t('themeDark')}
    >
      {theme === 'dark' ? (
        <MdLightMode className="theme-toggle__icon" aria-hidden />
      ) : (
        <MdDarkMode className="theme-toggle__icon" aria-hidden />
      )}
    </button>
  );
}
