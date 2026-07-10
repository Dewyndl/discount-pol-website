import { Agentation } from 'agentation';
import { useEffect } from 'react';

const AGENTATION_ENDPOINT = 'http://localhost:4747';
const TOOLBAR_HIDDEN_KEY = 'agentation-session-toolbar-hidden';

export function AgentationMount() {
  useEffect(() => {
    window.sessionStorage.removeItem(TOOLBAR_HIDDEN_KEY);
  }, []);

  return <Agentation endpoint={AGENTATION_ENDPOINT} className="agentation-toolbar" />;
}
