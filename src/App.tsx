import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { CatalogPage } from './pages/CatalogPage';
import { matchRoute } from './router';
import { ProductPage } from './pages/ProductPage';
import { SeoTextPage } from './pages/SeoTextPage';
import { AppStateProvider } from './state/AppStateContext';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const route = matchRoute();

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

  return <AppStateProvider>{page}</AppStateProvider>;
}
