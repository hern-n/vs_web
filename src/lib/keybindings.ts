export function parseKey(event: KeyboardEvent): string {
  const parts: string[] = [];

  if (event.ctrlKey || event.metaKey) parts.push('Ctrl');
  if (event.shiftKey) parts.push('Shift');
  if (event.altKey) parts.push('Alt');

  const key = event.key;
  if (key === 'Control' || key === 'Shift' || key === 'Alt' || key === 'Meta') {
    return '';
  }

  if (key === ' ') {
    parts.push('Space');
  } else if (key.length === 1) {
    parts.push(key.toUpperCase());
  } else {
    parts.push(key);
  }

  return parts.join('+');
}

export const defaultKeyMap: Record<string, string> = {
  'Ctrl+S': 'save',
  'Ctrl+O': 'openFile',
  'Ctrl+W': 'closeTab',
  'Ctrl+Tab': 'nextTab',
  'Ctrl+Shift+Tab': 'prevTab',
  'Ctrl+ArrowRight': 'nextTab',
  'Ctrl+ArrowLeft': 'prevTab',
  'Ctrl+,': 'openConfig',
  'Ctrl+F': 'find',
};
