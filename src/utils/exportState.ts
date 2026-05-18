import type { AdminState } from '../state/adminStore';

export function downloadAdminState(state: AdminState) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = `discount-pol-content-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function parseAdminStateFile(file: File): Promise<AdminState> {
  return file.text().then((content) => JSON.parse(content) as AdminState);
}
