import type { UserConfig } from './schema';

export function getDefaultConfig(): UserConfig {
  return {
    theme: 'monocolor',
    fontFamily: "'JetBrainsMono Nerd Font', 'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
    fontSize: 14,
    tabSize: 2,
    wordWrap: 'off',
    lineNumbers: 'on',
    minimap: true,
    sidebarWidth: 320,
    explorer: {
      autoReveal: true,
    },
  };
}
