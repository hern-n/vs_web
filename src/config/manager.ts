import type { UserConfig, ValidationResult } from './schema';
import { validateConfig } from './schema';
import { getDefaultConfig } from './defaults';

const CONFIG_FILENAME = 'config.json';

let configJsonFileHandle: FileSystemFileHandle | null = null;

export function setConfigFileHandle(handle: FileSystemFileHandle | null): void {
  configJsonFileHandle = handle;
}

export function getConfigFileHandle(): FileSystemFileHandle | null {
  return configJsonFileHandle;
}

export async function loadConfig(directoryHandle?: FileSystemDirectoryHandle, fallbackTheme?: string): Promise<ValidationResult> {
  if (directoryHandle) {
    try {
      const handle = await directoryHandle.getFileHandle(CONFIG_FILENAME);
      setConfigFileHandle(handle);
      const file = await handle.getFile();
      const text = await file.text();
      const raw = JSON.parse(text);
      const result = validateConfig(raw);
      if (fallbackTheme && !('theme' in raw)) {
        result.config.theme = fallbackTheme;
      }
      return result;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'NotFoundError') {
        const config = getDefaultConfig();
        if (fallbackTheme) config.theme = fallbackTheme;
        return { config, errors: [] };
      }
      const config = getDefaultConfig();
      if (fallbackTheme) config.theme = fallbackTheme;
      return {
        config,
        errors: [`Error al leer config.json: ${e instanceof Error ? e.message : String(e)}`],
      };
    }
  }

  const config = getDefaultConfig();
  if (fallbackTheme) config.theme = fallbackTheme;
  return { config, errors: [] };
}

export async function saveConfig(directoryHandle: FileSystemDirectoryHandle | undefined, config: UserConfig): Promise<void> {
  if (!directoryHandle) return;

  try {
    let handle = configJsonFileHandle;
    if (!handle) {
      handle = await directoryHandle.getFileHandle(CONFIG_FILENAME, { create: true });
      setConfigFileHandle(handle);
    }
    const writable = await handle.createWritable();
    await writable.write(JSON.stringify(config, null, 2));
    await writable.close();
  } catch (e) {
    console.error('Error al guardar config.json:', e);
  }
}
