import styles from './Tab.module.css';

interface TabProps {
  name: string;
  isActive: boolean;
  isDirty: boolean;
  onSelect: () => void;
  onClose: () => void;
}

export default function Tab({ name, isActive, isDirty, onSelect, onClose }: TabProps) {
  return (
    <div
      className={`${styles.tab} ${isActive ? styles.active : ''}`}
      onClick={onSelect}
    >
      <span className={styles.label}>{name}</span>
      {isDirty ? (
        <span className={styles.dirty}>●</span>
      ) : (
        <button
          className={styles.close}
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          title="Cerrar (Ctrl+W)"
        >
          ×
        </button>
      )}
    </div>
  );
}
