import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { CatalogPage } from './pages/CatalogPage';
import { matchRoute } from './router';
import { ProductPage } from './pages/ProductPage';
import { SeoTextPage } from './pages/SeoTextPage';

export function App() {
  const route = matchRoute();

  if (route.name === 'home') return <HomePage />;
  if (route.name === 'admin') return <AdminPage />;
  if (route.name === 'robots') return <SeoTextPage type="robots" />;
  if (route.name === 'sitemap') return <SeoTextPage type="sitemap" />;
  if (route.name === 'catalog') return <CatalogPage />;
  if (route.name === 'category') return <CatalogPage categorySlug={route.params.categorySlug} />;
  if (route.name === 'product') {
    return <ProductPage categorySlug={route.params.categorySlug} productSlug={route.params.productSlug} />;
  }

  return <HomePage />;
}
