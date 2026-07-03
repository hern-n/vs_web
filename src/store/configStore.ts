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

export const useConfigStore = create<ConfigState>((set, get) => ({
  config: getDefaultConfig(),
  errors: [],
  loaded: false,

  load: async (directoryHandle) => {
    const result = await loadConfig(directoryHandle);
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

function applyTheme(theme: 'dark' | 'light'): void {
  document.body.classList.remove('theme-dark', 'theme-light');
  document.body.classList.add(`theme-${theme}`);
}
