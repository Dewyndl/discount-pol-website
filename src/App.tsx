import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { matchRoute } from './router';

export function App() {
  const route = matchRoute();

  if (route.name === 'home') return <HomePage />;
  if (route.name === 'catalog') return <CatalogPage />;
  if (route.name === 'category') return <CatalogPage categorySlug={route.params.categorySlug} />;

  return <HomePage />;
}
