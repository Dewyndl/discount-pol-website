import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '../styles.css';

export const metadata: Metadata = {
  title: 'Дисконт напольных покрытий',
  description: 'Линолеум, ламинат, кварцвинил и керамогранит по распродажным ценам.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
