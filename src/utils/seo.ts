import { categories } from '../data/categories';
import { products } from '../data/products';
import { siteSettings } from '../data/settings';

export function applySeo(title = siteSettings.defaultSeoTitle, description = siteSettings.defaultSeoDescription) {
  document.title = title;
  upsertMeta('description', description);
}

export function getSitemapUrls(origin: string) {
  const base = origin.replace(/\/$/, '');
  const urls = [`${base}/`, `${base}/catalog/`];

  categories.filter((category) => category.isPublished).forEach((category) => {
    urls.push(`${base}/catalog/${category.slug}/`);
  });

  products.filter((product) => product.isPublished).forEach((product) => {
    const category = categories.find((item) => item.id === product.categoryId);
    if (category) urls.push(`${base}/catalog/${category.slug}/${product.slug}/`);
  });

  return urls;
}

function upsertMeta(name: string, content: string) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}
