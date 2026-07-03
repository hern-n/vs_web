import { useState, useEffect, useCallback } from 'react';
import { readDirectory } from '../lib/fileSystem';
import type { FileEntry } from '../lib/fileSystem';
import { useEditorStore } from '../store/editorStore';
import { FileIcon, FolderIcon } from '../icons';
import ExplorerItem from './ExplorerItem';
import ContextMenu from './ContextMenu';
import styles from './Explorer.module.css';

interface ExplorerProps {
  directoryHandle: FileSystemDirectoryHandle | null;
  onOpenFile?: () => void;
  onOpenFolder?: () => void;
}

export default function Explorer({ directoryHandle, onOpenFile, onOpenFolder }: ExplorerProps) {
  const [entries, setEntries] = useState<FileEntry[]>([]);
  const [newEntryTarget, setNewEntryTarget] = useState<{ name: string; kind: 'file' | 'directory' } | null>(null);
  const [folderMenu, setFolderMenu] = useState<{ x: number; y: number } | null>(null);
  const editorOpenFile = useEditorStore(s => s.openFile);
  const setDirectoryHandle = useEditorStore(s => s.setDirectoryHandle);

  const refresh = useCallback(async () => {
    if (!directoryHandle) return;
    const result = await readDirectory(directoryHandle, 0);
    if (result.ok) {
      setEntries(result.value);
    }
  }, [directoryHandle]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleFileClick = async (entry: FileEntry) => {
    if (entry.kind === 'file') {
      const fileHandle = entry.handle as FileSystemFileHandle;
      const file = await fileHandle.getFile();
      const content = await file.text();
      editorOpenFile(entry.name, content, fileHandle);
    }
  };

  const handleCreateEntry = async (name: string) => {
    if (!directoryHandle || !newEntryTarget) return;
    const trimmed = name.trim();
    if (!trimmed) {
      setNewEntryTarget(null);
      return;
    }
    if (newEntryTarget.kind === 'file') {
      const { createFile } = await import('../lib/fileSystem');
      const result = await createFile(directoryHandle, trimmed);
      if (result.ok) {
        const file = await result.value.getFile();
        const content = await file.text();
        editorOpenFile(trimmed, content, result.value);
      }
    } else {
      const { createDirectory } = await import('../lib/fileSystem');
      await createDirectory(directoryHandle, trimmed);
    }
    setNewEntryTarget(null);
    refresh();
  };

  const handleNewEntryKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCreateEntry((e.target as HTMLInputElement).value);
    } else if (e.key === 'Escape') {
      setNewEntryTarget(null);
    }
  };

  const handleFolderContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setFolderMenu({ x: e.clientX, y: e.clientY });
  };

  const handleCloseFolder = () => {
    setDirectoryHandle(null);
  };

  if (!directoryHandle) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>Abre una carpeta para explorar archivos</p>
        <div className={styles.emptyActions}>
          <button className={styles.emptyBtn} onClick={onOpenFile}>
            <FileIcon size={14} /> Abrir archivo
          </button>
          <button className={styles.emptyBtn} onClick={onOpenFolder}>
            <FolderIcon size={14} /> Abrir carpeta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.header}>
        <div className={styles.headerLeft} onContextMenu={handleFolderContextMenu}>
          <span className={styles.title}>EXPLORADOR</span>
          <span className={styles.folderName}>{directoryHandle.name}</span>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.headerBtn}
            title="Nuevo Archivo"
            onClick={() => setNewEntryTarget({ name: '', kind: 'file' })}
          >
            <FileIcon size={14} />
          </button>
          <button
            className={styles.headerBtn}
            title="Nueva Carpeta"
            onClick={() => setNewEntryTarget({ name: '', kind: 'directory' })}
          >
            <FolderIcon size={14} />
          </button>
        </div>
      </div>
      {folderMenu && (
        <ContextMenu
          x={folderMenu.x}
          y={folderMenu.y}
          items={[{ label: 'Cerrar carpeta', action: handleCloseFolder }]}
          onClose={() => setFolderMenu(null)}
        />
      )}
      <div className={styles.tree}>
        {newEntryTarget && (
          <div
            className={styles.newEntry}
            style={{ paddingLeft: '24px' }}
          >
            <span className={styles.icon}>
              {newEntryTarget.kind === 'directory' ? <FolderIcon size={14} /> : <FileIcon size={14} />}
            </span>
            <input
              className={styles.newEntryInput}
              placeholder={newEntryTarget.kind === 'file' ? 'nombre.ts' : 'nueva-carpeta'}
              autoFocus
              onBlur={(e) => handleCreateEntry(e.target.value)}
              onKeyDown={handleNewEntryKeyDown}
            />
          </div>
        )}
        {entries.map(entry => (
          <ExplorerItem
            key={entry.name}
            entry={entry}
            onClick={handleFileClick}
            parentHandle={directoryHandle}
            onRefresh={refresh}
          />
        ))}
      </div>
    </div>
  );
}
