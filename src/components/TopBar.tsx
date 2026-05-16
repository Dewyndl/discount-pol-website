import { useEffect, useState } from 'react';
import { Clock, MapPin, Menu, X } from 'lucide-react';

import { useAppState } from '../state/AppStateContext';
import { ContactLinks } from './ContactLinks';

interface TopBarProps {
  title?: string;
  className?: string;
}

export function TopBar({ title, className = '' }: TopBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    state: { contacts, site },
    selectors: { publishedCategories },
  } = useAppState();
  const brandTitle = title ?? site.siteTitle;

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  return (
    <header className={`top-bar ${className}`.trim()}>
      <div className="top-bar__inner public-layout__container">
        <a className="top-bar__brand" href="/" aria-label={`${brandTitle}: на главную`}>
          {site.logo ? <img className="top-bar__logo" src={site.logo} alt={brandTitle} /> : <span>{brandTitle}</span>}
        </a>

        <button
          className={`top-bar__menu-button ${isMenuOpen ? 'top-bar__menu-button--open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>

        <nav
          id="site-navigation"
          className={`top-bar__nav ${isMenuOpen ? 'top-bar__nav--open' : ''}`}
          aria-label="Основная навигация"
        >
          <a href="/" onClick={() => setIsMenuOpen(false)}>
            Главная
          </a>
          <a href="/catalog" onClick={() => setIsMenuOpen(false)}>
            Каталог
          </a>
          {publishedCategories.map((category) => (
            <a href={`/catalog/${category.slug}/`} key={category.id} onClick={() => setIsMenuOpen(false)}>
              {category.name}
            </a>
          ))}
          <a href="#contacts" onClick={() => setIsMenuOpen(false)}>
            Контакты
          </a>
        </nav>

        <div className="top-bar__meta" aria-label="Контактная информация">
          <span className="top-bar__meta-item">
            <MapPin aria-hidden="true" size={16} />
            {contacts.address}
          </span>
          <span className="top-bar__meta-item">
            <Clock aria-hidden="true" size={16} />
            {contacts.workingHours}
          </span>
        </div>

        <ContactLinks compact className={`top-bar__contacts ${isMenuOpen ? 'top-bar__contacts--open' : ''}`} />
      </div>
    </header>
  );
}
