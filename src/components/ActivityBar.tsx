import styles from './ActivityBar.module.css';

type ViewId = 'explorer' | 'search' | 'settings' | null;

interface ActivityBarProps {
  activeView: ViewId;
  onViewChange: (view: ViewId) => void;
}

const views: { id: ViewId; icon: string; label: string }[] = [
  { id: 'explorer', icon: '📁', label: 'Explorador' },
  { id: 'search', icon: '🔍', label: 'Buscar' },
  { id: 'settings', icon: '⚙️', label: 'Configuración' },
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
