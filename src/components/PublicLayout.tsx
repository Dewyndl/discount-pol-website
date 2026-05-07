import type { ReactNode } from 'react';

import { contactSettings, siteSettings } from '../data/settings';
import { ContactLinks } from './ContactLinks';
import { TopBar } from './TopBar';

interface PublicLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PublicLayout({ children, className = '' }: PublicLayoutProps) {
  return (
    <div className={`public-layout ${className}`.trim()}>
      <TopBar />
      <main className="public-layout__main">{children}</main>
      <footer className="public-layout__footer">
        <div className="public-layout__container public-layout__footer-inner">
          <div>
            <strong className="public-layout__footer-brand">{siteSettings.siteTitle}</strong>
            <p className="public-layout__footer-text">{contactSettings.address}</p>
            <p className="public-layout__footer-text">{contactSettings.workingHours}</p>
          </div>
          <ContactLinks compact className="public-layout__footer-contacts" />
        </div>
      </footer>
    </div>
  );
}
