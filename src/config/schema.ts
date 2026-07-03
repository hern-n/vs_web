export const THEME_NAMES = [
  'monocolor', 'monocolor-light',
  'dracula', 'dracula-light',
  'catppuccin', 'catppuccin-light',
  'one-dark', 'one-dark-light',
  'nord', 'nord-light',
  'solarized', 'solarized-light',
  'monokai', 'monokai-light',
  'tokyo-night', 'tokyo-night-light',
  'gruvbox', 'gruvbox-light',
  'night-owl', 'night-owl-light',
  'ayu', 'ayu-light',
  'synthwave-84', 'synthwave-84-light',
  'rose-pine', 'rose-pine-light',
] as const;

export type ThemeName = typeof THEME_NAMES[number];

export interface UserConfig {
  theme: string;
  fontFamily: string;
  fontSize: number;
  tabSize: number;
  wordWrap: 'on' | 'off' | 'wordWrapColumn';
  lineNumbers: 'on' | 'off' | 'relative';
  minimap: boolean;
  sidebarWidth: number;
  explorer: {
    autoReveal: boolean;
  };
}

export interface ValidationResult {
  config: UserConfig;
  errors: string[];
}

import { getDefaultConfig } from './defaults';

export function validateConfig(raw: unknown): ValidationResult {
  const errors: string[] = [];
  const defaults = getDefaultConfig();
  let config: UserConfig = { ...defaults };

  if (raw === null || typeof raw !== 'object') {
    return { config: defaults, errors: ['config.json no es un objeto válido'] };
  }

  const obj = raw as Record<string, unknown>;

  if (typeof obj.theme === 'string' && THEME_NAMES.includes(obj.theme as ThemeName)) {
    config.theme = obj.theme;
  } else if (obj.theme !== undefined) {
    errors.push(`tema inválido: "${obj.theme}". Usando "monocolor".`);
  }

  if (typeof obj.fontFamily === 'string' && obj.fontFamily.length > 0) {
    config.fontFamily = obj.fontFamily;
  } else if (obj.fontFamily !== undefined) {
    errors.push('fontFamily inválido. Usando default.');
  }

  if (typeof obj.fontSize === 'number' && obj.fontSize >= 8 && obj.fontSize <= 72) {
    config.fontSize = obj.fontSize;
  } else if (obj.fontSize !== undefined) {
    errors.push(`fontSize inválido: ${obj.fontSize}. Usando ${defaults.fontSize}.`);
  }

  if (typeof obj.tabSize === 'number' && obj.tabSize >= 1 && obj.tabSize <= 8) {
    config.tabSize = obj.tabSize;
  } else if (obj.tabSize !== undefined) {
    errors.push(`tabSize inválido: ${obj.tabSize}. Usando ${defaults.tabSize}.`);
  }

  if (['on', 'off', 'wordWrapColumn'].includes(obj.wordWrap as string)) {
    config.wordWrap = obj.wordWrap as UserConfig['wordWrap'];
  } else if (obj.wordWrap !== undefined) {
    errors.push(`wordWrap inválido: "${obj.wordWrap}". Usando "off".`);
  }

  if (['on', 'off', 'relative'].includes(obj.lineNumbers as string)) {
    config.lineNumbers = obj.lineNumbers as UserConfig['lineNumbers'];
  } else if (obj.lineNumbers !== undefined) {
    errors.push(`lineNumbers inválido: "${obj.lineNumbers}". Usando "on".`);
  }

  if (typeof obj.minimap === 'boolean') {
    config.minimap = obj.minimap;
  }

  if (typeof obj.sidebarWidth === 'number' && obj.sidebarWidth >= 100 && obj.sidebarWidth <= 600) {
    config.sidebarWidth = obj.sidebarWidth;
  }

  if (typeof obj.explorer === 'object' && obj.explorer !== null) {
    const exp = obj.explorer as Record<string, unknown>;
    if (typeof exp.autoReveal === 'boolean') {
      config.explorer.autoReveal = exp.autoReveal;
    }
  }

  return { config, errors };
}
