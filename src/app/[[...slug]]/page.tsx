import { ClientApp } from '../ClientApp';

interface CatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug = [] } = await params;
  const initialPathname = slug.length ? `/${slug.join('/')}` : '/';

  return <ClientApp initialPathname={initialPathname} />;
}
