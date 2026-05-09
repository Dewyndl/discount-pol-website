import { getSitemapUrls } from '../utils/seo';

interface SeoTextPageProps {
  type: 'robots' | 'sitemap';
}

export function SeoTextPage({ type }: SeoTextPageProps) {
  const origin = window.location.origin;
  const text = type === 'robots' ? buildRobots(origin) : buildSitemap(origin);

  return <pre className="seo-text-page">{text}</pre>;
}

function buildRobots(origin: string) {
  return [`User-agent: *`, `Allow: /`, `Disallow: /admin/`, `Sitemap: ${origin}/sitemap.xml`].join('\n');
}

function buildSitemap(origin: string) {
  const urls = getSitemapUrls(origin)
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n');

  return [`<?xml version="1.0" encoding="UTF-8"?>`, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`, urls, `</urlset>`].join('\n');
}
