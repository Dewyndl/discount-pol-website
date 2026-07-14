'use client';

import { useState } from 'react';

import { AgentationMount } from '../components/AgentationMount';
import { HomePage } from '../views/HomePage';
import { AdminPage } from '../views/AdminPage';
import { CatalogPage } from '../views/CatalogPage';
import { matchRoute } from '../router';
import { ProductPage } from '../views/ProductPage';
import { SeoTextPage } from '../views/SeoTextPage';
import { AppStateProvider } from '../state/AppStateContext';
import type { AdminState } from '../state/adminStore';
import { NotFoundPage } from '../views/NotFoundPage';

const isAgentationEnabled = process.env.NODE_ENV === 'development';

interface ClientAppProps {
  initialPathname: string;
  initialState: AdminState;
}

export function ClientApp({ initialPathname, initialState }: ClientAppProps) {
  const [pathname] = useState(initialPathname);

  const route = matchRoute(pathname);

  let page = <NotFoundPage />;

  if (route.name === 'home') page = <HomePage />;
  if (route.name === 'admin') page = <AdminPage />;
  if (route.name === 'robots') page = <SeoTextPage type="robots" />;
  if (route.name === 'sitemap') page = <SeoTextPage type="sitemap" />;
  if (route.name === 'catalog') page = <CatalogPage />;
  if (route.name === 'category') page = <CatalogPage categorySlug={route.params.categorySlug} />;
  if (route.name === 'product') {
    page = <ProductPage categorySlug={route.params.categorySlug} productSlug={route.params.productSlug} />;
  }

  return (
    <AppStateProvider initialState={initialState}>
      {page}
      {isAgentationEnabled ? <AgentationMount /> : null}
    </AppStateProvider>
  );
}
