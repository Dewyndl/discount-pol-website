import { Clock, MapPin } from 'lucide-react';

import { contactSettings, siteSettings } from '../data/settings';
import { ContactLinks } from './ContactLinks';

interface TopBarProps {
  title?: string;
  className?: string;
}

export function TopBar({ title = siteSettings.siteTitle, className = '' }: TopBarProps) {
  return (
    <header className={`top-bar ${className}`.trim()}>
      <div className="top-bar__inner public-layout__container">
        <a className="top-bar__brand" href="/" aria-label={`${title}: на главную`}>
          {siteSettings.logo ? <img className="top-bar__logo" src={siteSettings.logo} alt={title} /> : <span>{title}</span>}
        </a>

        <div className="top-bar__meta" aria-label="Контактная информация">
          <span className="top-bar__meta-item">
            <MapPin aria-hidden="true" size={16} />
            {contactSettings.address}
          </span>
          <span className="top-bar__meta-item">
            <Clock aria-hidden="true" size={16} />
            {contactSettings.workingHours}
          </span>
        </div>

        <ContactLinks compact className="top-bar__contacts" />
      </div>
    </header>
  );
}
