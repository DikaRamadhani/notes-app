import { useLocale } from '../hooks';

export default function Loading({ fullPage = false }) {
  const { t } = useLocale();
  const className = fullPage ? 'loading loading--page' : 'loading';
  return (
    <div className={className} role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden />
      <span className="loading__text">{t('loading')}</span>
    </div>
  );
}
