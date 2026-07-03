export interface FileInfo {
  name: string;
  content: string;
  handle: FileSystemFileHandle;
}

export interface FileEntry {
  name: string;
  kind: 'file' | 'directory';
  handle: FileSystemFileHandle | FileSystemDirectoryHandle;
}

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function isFileSystemAccessSupported(): boolean {
  return 'showOpenFilePicker' in window && 'showDirectoryPicker' in window;
}

export async function openFile(): Promise<Result<FileInfo>> {
  try {
    const [handle] = await window.showOpenFilePicker({
      types: [{ description: 'Archivos de texto', accept: { 'text/*': ['.txt', '.js', '.ts', '.tsx', '.jsx', '.html', '.css', '.json', '.md', '.py', '.rs', '.go', '.yml', '.yaml', '.toml', '.xml', '.svg', '.sh', '.bat', '.env', '.gitignore'] } }],
      multiple: false,
    });

    const file = await handle.getFile();
    const content = await file.text();

    return { ok: true, value: { name: handle.name, content, handle } };
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      return { ok: false, error: 'Operación cancelada por el usuario' };
    }
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function openDirectory(): Promise<Result<FileSystemDirectoryHandle>> {
  try {
    const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
    return { ok: true, value: handle };
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      return { ok: false, error: 'Operación cancelada por el usuario' };
    }
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function saveFile(handle: FileSystemFileHandle, content: string): Promise<Result<void>> {
  try {
    const permission = await handle.queryPermission({ mode: 'readwrite' });
    if (permission !== 'granted') {
      const result = await handle.requestPermission({ mode: 'readwrite' });
      if (result !== 'granted') {
        return { ok: false, error: 'Permiso de escritura denegado' };
      }
    }

    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    return { ok: true, value: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function readDirectory(handle: FileSystemDirectoryHandle, maxDepth = 2, currentDepth = 0): Promise<Result<FileEntry[]>> {
  if (currentDepth > maxDepth) return { ok: true, value: [] };

  const entries: FileEntry[] = [];

  try {
    for await (const entry of handle.values()) {
      if (entry.name.startsWith('.') && entry.name !== '.gitignore') continue;
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;

      entries.push({
        name: entry.name,
        kind: entry.kind as 'file' | 'directory',
        handle: entry as FileSystemFileHandle | FileSystemDirectoryHandle,
      });

      if (entry.kind === 'directory' && currentDepth < maxDepth) {
        const subResult = await readDirectory(entry as FileSystemDirectoryHandle, maxDepth, currentDepth + 1);
        if (subResult.ok) {
          entries.push(...subResult.value);
        }
      }
    }

    return { ok: true, value: entries };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function createFile(parentHandle: FileSystemDirectoryHandle, name: string): Promise<Result<FileSystemFileHandle>> {
  try {
    const handle = await parentHandle.getFileHandle(name, { create: true });
    return { ok: true, value: handle };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function createDirectory(
  parentHandle: FileSystemDirectoryHandle,
  name: string,
): Promise<Result<FileSystemDirectoryHandle>> {
  try {
    const handle = await parentHandle.getDirectoryHandle(name, { create: true });
    return { ok: true, value: handle };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function deleteEntry(parentHandle: FileSystemDirectoryHandle, name: string, kind: 'file' | 'directory'): Promise<Result<void>> {
  try {
    await parentHandle.removeEntry(name, { recursive: kind === 'directory' });
    return { ok: true, value: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function renameEntry(
  parentHandle: FileSystemDirectoryHandle,
  oldName: string,
  newName: string,
  kind: 'file' | 'directory',
): Promise<Result<void>> {
  try {
    if (kind === 'file') {
      const oldHandle = await parentHandle.getFileHandle(oldName);
      const file = await oldHandle.getFile();
      const content = await file.text();
      const newHandle = await parentHandle.getFileHandle(newName, { create: true });
      const writable = await newHandle.createWritable();
      await writable.write(content);
      await writable.close();
      await parentHandle.removeEntry(oldName);
    } else {
      throw new Error('Renombrar directorios no soportado');
    }
    return { ok: true, value: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
