import { useEditorStore } from '../store/editorStore';
import Explorer from './Explorer';
import SearchPanel from './SearchPanel';
import SettingsPanel from './SettingsPanel';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeView: 'explorer' | 'search' | 'settings' | null;
  onOpenFile?: () => void;
  onOpenFolder?: () => void;
}

export default function Sidebar({ activeView, onOpenFile, onOpenFolder }: SidebarProps) {
  const directoryHandle = useEditorStore(s => s.directoryHandle);

  if (!activeView) return null;

  return (
    <aside className={styles.sidebar}>
      {activeView === 'explorer' && (
        <Explorer directoryHandle={directoryHandle} onOpenFile={onOpenFile} onOpenFolder={onOpenFolder} />
      )}
      {activeView === 'search' && (
        <SearchPanel />
      )}
      {activeView === 'settings' && (
        <SettingsPanel />
      )}
    </aside>
  );
}
