import { FileIcon, FolderIcon } from '../../icons';
import styles from './WelcomePanel.module.css';

interface WelcomePanelProps {
  onOpenFile: () => void;
  onOpenFolder: () => void;
  folderOpen?: boolean;
}

export default function WelcomePanel({ onOpenFile, onOpenFolder, folderOpen }: WelcomePanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.content}>
        <h1 className={styles.title}>VS Web</h1>
        <p className={styles.subtitle}>Editor de código ligero en el navegador</p>

        <div className={styles.actions}>
          <button className={styles.btn} onClick={onOpenFile}>
            <span className={styles.btnIcon}><FileIcon size={18} /></span>
            <span className={styles.btnLabel}>Abrir archivo</span>
            <span className={styles.btnKey}>Ctrl+O</span>
          </button>
          <button
            className={`${styles.btn} ${folderOpen ? styles.btnDisabled : ''}`}
            onClick={folderOpen ? undefined : onOpenFolder}
            title={folderOpen ? 'Ya hay una carpeta abierta' : 'Abrir carpeta'}
          >
            <span className={styles.btnIcon}><FolderIcon size={18} /></span>
            <span className={styles.btnLabel}>
              {folderOpen ? 'Carpeta abierta' : 'Abrir carpeta'}
            </span>
            <span className={styles.btnKey} />
          </button>
        </div>
      </div>
    </div>
  );
}
