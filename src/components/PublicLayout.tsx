import type { ReactNode } from 'react';

import { useAppState } from '../state/AppStateContext';
import { ContactLinks } from './ContactLinks';
import { TopBar } from './TopBar';

interface PublicLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PublicLayout({ children, className = '' }: PublicLayoutProps) {
  const {
    state: { contacts, site },
  } = useAppState();

  return (
    <div className={`public-layout ${className}`.trim()}>
      <TopBar />
      <main className="public-layout__main">{children}</main>
      <footer className="public-layout__footer">
        <div className="public-layout__container public-layout__footer-inner">
          <div>
            <strong className="public-layout__footer-brand">{site.siteTitle}</strong>
            <p className="public-layout__footer-text">{contacts.address}</p>
            <p className="public-layout__footer-text">{contacts.workingHours}</p>
          </div>
          <ContactLinks compact className="public-layout__footer-contacts" />
        </div>
      </footer>
    </div>
  );
}
