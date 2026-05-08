export type RouteName = 'home' | 'catalog' | 'category' | 'product' | 'admin' | 'robots' | 'sitemap' | 'not-found';

export interface RouteMatch {
  name: RouteName;
  params: Record<string, string>;
}

export function matchRoute(pathname = window.location.pathname): RouteMatch {
  const path = pathname.replace(/\/+$/, '') || '/';
  const parts = path.split('/').filter(Boolean);

  if (path === '/') return { name: 'home', params: {} };
  if (path === '/catalog') return { name: 'catalog', params: {} };
  if (path === '/admin' || path.startsWith('/admin/')) return { name: 'admin', params: {} };
  if (path === '/robots.txt') return { name: 'robots', params: {} };
  if (path === '/sitemap.xml') return { name: 'sitemap', params: {} };

  if (parts[0] === 'catalog' && parts.length === 2) {
    return { name: 'category', params: { categorySlug: parts[1] } };
  }

  if (parts[0] === 'catalog' && parts.length === 3) {
    return { name: 'product', params: { categorySlug: parts[1], productSlug: parts[2] } };
  }

  return { name: 'not-found', params: {} };
}

export function productPath(categorySlug: string, productSlug: string) {
  return `/catalog/${categorySlug}/${productSlug}/`;
}
