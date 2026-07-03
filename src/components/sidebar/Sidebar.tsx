import { useEditorStore } from '../../store/editorStore';
import Explorer from './Explorer';
import SearchPanel from '../panels/SearchPanel';
import SettingsPanel from '../panels/SettingsPanel';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeView: 'explorer' | 'search' | 'settings' | null;
  onOpenFile?: () => void;
  onOpenFolder?: () => void;
  onCloseFolder?: () => void;
}

export default function Sidebar({ activeView, onOpenFile, onOpenFolder, onCloseFolder }: SidebarProps) {
  const directoryHandle = useEditorStore(s => s.directoryHandle);

  if (!activeView) return null;

  return (
    <aside className={styles.sidebar}>
      {activeView === 'explorer' && (
        <Explorer directoryHandle={directoryHandle} onOpenFile={onOpenFile} onOpenFolder={onOpenFolder} onCloseFolder={onCloseFolder} />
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
