import { create } from 'zustand';
import type { UserConfig } from '../config/schema';
import { getDefaultConfig } from '../config/defaults';
import { loadConfig, saveConfig } from '../config/manager';

interface ConfigState {
  config: UserConfig;
  errors: string[];
  loaded: boolean;

  load: (directoryHandle?: FileSystemDirectoryHandle) => Promise<void>;
  updateConfig: (partial: Partial<UserConfig>) => void;
  save: (directoryHandle?: FileSystemDirectoryHandle) => Promise<void>;
}

function applyTheme(theme: string): void {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('vsweb-theme', theme); } catch {}
}

function loadSavedTheme(): string {
  try {
    const saved = localStorage.getItem('vsweb-theme');
    if (saved) return saved;
  } catch {}
  return getDefaultConfig().theme;
}

const initialTheme = loadSavedTheme();
applyTheme(initialTheme);

export const useConfigStore = create<ConfigState>((set, get) => ({
  config: { ...getDefaultConfig(), theme: loadSavedTheme() },
  errors: [],
  loaded: false,

  load: async (directoryHandle) => {
    const savedTheme = loadSavedTheme();
    const result = await loadConfig(directoryHandle, savedTheme);
    set({ config: result.config, errors: result.errors, loaded: true });
    applyTheme(result.config.theme);
  },

  updateConfig: (partial) => {
    set(state => {
      const newConfig = { ...state.config, ...partial };
      if (partial.theme) {
        applyTheme(partial.theme);
      }
      return { config: newConfig };
    });
  },

  save: async (directoryHandle) => {
    const { config } = get();
    await saveConfig(directoryHandle, config);
  },
}));
