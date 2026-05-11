import { Clock, MapPin } from 'lucide-react';

import { useAppState } from '../state/AppStateContext';
import { ContactLinks } from './ContactLinks';

interface TopBarProps {
  title?: string;
  className?: string;
}

export function TopBar({ title, className = '' }: TopBarProps) {
  const {
    state: { contacts, site },
  } = useAppState();
  const brandTitle = title ?? site.siteTitle;

  return (
    <header className={`top-bar ${className}`.trim()}>
      <div className="top-bar__inner public-layout__container">
        <a className="top-bar__brand" href="/" aria-label={`${brandTitle}: на главную`}>
          {site.logo ? <img className="top-bar__logo" src={site.logo} alt={brandTitle} /> : <span>{brandTitle}</span>}
        </a>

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

        <ContactLinks compact className="top-bar__contacts" />
      </div>
    </header>
  );
}
