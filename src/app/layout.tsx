import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '../styles.css';

export const metadata: Metadata = {
  title: 'Дисконт напольных покрытий',
  description: 'Ламинат, SPC и LVT по распродажным ценам.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
