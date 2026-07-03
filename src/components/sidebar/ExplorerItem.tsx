import { useState, useCallback } from 'react';
import { readDirectory } from '../../lib/fileSystem';
import type { FileEntry } from '../../lib/fileSystem';
import { FileTypeIcon, FolderIcon, FolderOpenIcon, ChevronRightIcon, ChevronDownIcon } from '../../icons';
import ContextMenu from '../ui/ContextMenu';
import styles from './ExplorerItem.module.css';

interface ExplorerItemProps {
  entry: FileEntry;
  onClick: (entry: FileEntry) => void;
  depth?: number;
  parentHandle?: FileSystemDirectoryHandle;
  onRefresh?: () => void;
}

export default function ExplorerItem({ entry, onClick, depth = 0, parentHandle, onRefresh }: ExplorerItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<FileEntry[]>([]);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [newName, setNewName] = useState(entry.name);
  const isDirectory = entry.kind === 'directory';

  const handleClick = async () => {
    if (isDirectory) {
      setExpanded(!expanded);
      if (!expanded && children.length === 0) {
        const result = await readDirectory(entry.handle as FileSystemDirectoryHandle);
        if (result.ok) {
          setChildren(result.value);
        }
      }
    } else {
      onClick(entry);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleRename = useCallback(async () => {
    if (!parentHandle || !newName.trim() || newName === entry.name) {
      setRenaming(false);
      return;
    }
    const { renameEntry } = await import('../../lib/fileSystem');
    const result = await renameEntry(parentHandle, entry.name, newName.trim(), entry.kind);
    if (result.ok) {
      setRenaming(false);
      onRefresh?.();
    }
    setRenaming(false);
  }, [parentHandle, entry, newName, onRefresh]);

  const handleRenameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setRenaming(false);
      setNewName(entry.name);
    }
  };

  const handleDelete = useCallback(async () => {
    if (!parentHandle) return;
    const confirmed = window.confirm(`Eliminar "${entry.name}"?`);
    if (!confirmed) return;
    const { deleteEntry } = await import('../../lib/fileSystem');
    const result = await deleteEntry(parentHandle, entry.name, entry.kind);
    if (result.ok) {
      onRefresh?.();
    }
  }, [parentHandle, entry, onRefresh]);

  const handleContextAction = (action: string) => {
    if (action === 'rename') {
      setRenaming(true);
      setNewName(entry.name);
    } else if (action === 'delete') {
      handleDelete();
    }
  };

  return (
    <div>
      <div
        className={`${styles.item} ${renaming ? styles.renaming : ''}`}
        style={{ paddingLeft: `${8 + depth * 16}px` }}
        onClick={handleClick}
        onContextMenu={handleContextMenu}
      >
        {isDirectory && (
          <span className={styles.chevron}>{expanded ? <ChevronDownIcon size={10} /> : <ChevronRightIcon size={10} />}</span>
        )}
        <span className={styles.icon}>
          {isDirectory ? (expanded ? <FolderOpenIcon size={16} /> : <FolderIcon size={16} />) : <FileTypeIcon filename={entry.name} size={16} />}
        </span>
        {renaming ? (
          <input
            className={styles.renameInput}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={handleRenameKeyDown}
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={styles.label}>{entry.name}</span>
        )}
      </div>
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={[
            { label: 'Renombrar', action: () => handleContextAction('rename') },
            { label: 'Eliminar', action: () => handleContextAction('delete'), separator: true },
          ]}
          onClose={() => setContextMenu(null)}
        />
      )}
      {isDirectory && expanded && (
        <div>
          {children.map(child => (
            <ExplorerItem
              key={child.name}
              entry={child}
              onClick={onClick}
              depth={depth + 1}
              parentHandle={entry.handle as FileSystemDirectoryHandle}
              onRefresh={onRefresh}
            />
          ))}
        </div>
      )}
    </div>
  );
}
