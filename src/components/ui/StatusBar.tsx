import { useState, useEffect } from 'react';
import { isFileSystemAccessSupported } from '../../lib/fileSystem';
import { SaveIcon, WarningIcon } from '../../icons';
import styles from './StatusBar.module.css';

interface StatusBarProps {
  onSave: () => void;
}

export default function StatusBar({ onSave }: StatusBarProps) {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <footer className={styles.bar}>
      <div className={styles.left}>
        <span className={styles.item}>VS Web</span>
        {!isFileSystemAccessSupported() && (
          <span className={styles.item} title="Usa Chrome, Edge o Brave para editar archivos locales">
            <WarningIcon size={14} /> Chromium requerido
          </span>
        )}
      </div>
      <div className={styles.right}>
        <button className={styles.button} onClick={onSave} title="Guardar (Ctrl+S)">
          <SaveIcon size={14} /> Guardar
        </button>
        <span className={styles.item}>{windowSize.width}×{windowSize.height}</span>
      </div>
    </footer>
  );
}
