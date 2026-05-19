import { useAppState } from '../state/AppStateContext';
import { handleImageFallback } from '../utils/imageFallback';
import { ContactLinks } from './ContactLinks';

interface TopBarProps {
  title?: string;
  className?: string;
}

export function TopBar({ title, className = '' }: TopBarProps) {
  const {
    state: { site },
  } = useAppState();
  const brandTitle = title ?? site.siteTitle;

  return (
    <header className={`top-bar ${className}`.trim()}>
      <div className="top-bar__inner public-layout__container">
        <a className="top-bar__brand" href="/" aria-label={`${brandTitle}: на главную`}>
          {site.logo ? <img className="top-bar__logo" src={site.logo} alt={brandTitle} onError={handleImageFallback} /> : <span>{brandTitle}</span>}
        </a>

        <nav id="site-navigation" className="top-bar__nav" aria-label="Основная навигация">
          <a href="/">Главная</a>
          <a href="/catalog">Каталог</a>
        </nav>

        <ContactLinks compact className="top-bar__contacts" />
      </div>
    </header>
  );
}
