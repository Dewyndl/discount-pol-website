import { HomePage } from './pages/HomePage';
import { matchRoute } from './router';

export function App() {
  const route = matchRoute();

  if (route.name === 'home') return <HomePage />;

  return <HomePage />;
}
