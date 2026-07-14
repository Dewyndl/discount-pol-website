import { ClientApp } from '../ClientApp';
import { readContentState } from '../../server/contentStore';

interface CatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug = [] } = await params;
  const initialPathname = slug.length ? `/${slug.join('/')}` : '/';
  const initialState = await readContentState();

  return <ClientApp initialPathname={initialPathname} initialState={initialState} />;
}
