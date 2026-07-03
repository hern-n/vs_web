import type { UserConfig } from './schema';

export function getDefaultConfig(): UserConfig {
  return {
    theme: 'dark',
    fontFamily: "'Cascadia Code', 'Fira Code', 'JetBrains Mono', 'Consolas', monospace",
    fontSize: 14,
    tabSize: 2,
    wordWrap: 'off',
    lineNumbers: 'on',
    minimap: true,
    sidebarWidth: 260,
    explorer: {
      autoReveal: true,
    },
  };
}
