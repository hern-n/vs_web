import { useEffect } from 'react';
import { parseKey, defaultKeyMap } from '../lib/keybindings';
import { executeCommand } from '../lib/commands';

export function useKeyboardShortcuts(): void {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      const key = parseKey(event);
      if (!key) return;

      const command = defaultKeyMap[key];
      if (command) {
        event.preventDefault();
        executeCommand(command);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
}
