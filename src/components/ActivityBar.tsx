import { FolderIcon, SearchIcon, SettingsIcon } from '../icons';
import styles from './ActivityBar.module.css';

type ViewId = 'explorer' | 'search' | 'settings' | null;

interface ActivityBarProps {
  activeView: ViewId;
  onViewChange: (view: ViewId) => void;
}

const views: { id: ViewId; icon: React.ReactNode; label: string }[] = [
  { id: 'explorer', icon: <FolderIcon size={20} />, label: 'Explorador' },
  { id: 'search', icon: <SearchIcon size={20} />, label: 'Buscar' },
  { id: 'settings', icon: <SettingsIcon size={20} />, label: 'Configuración' },
];

export default function ActivityBar({ activeView, onViewChange }: ActivityBarProps) {
  return (
    <nav className={styles.bar}>
      {views.map(view => (
        <button
          key={view.id}
          className={`${styles.button} ${activeView === view.id ? styles.active : ''}`}
          onClick={() => onViewChange(activeView === view.id ? null : view.id)}
          title={view.label}
        >
          <span className={styles.icon}>{view.icon}</span>
        </button>
      ))}
    </nav>
  );
}
