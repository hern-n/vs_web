import Editor from './Editor';
import Tabs from './Tabs';
import styles from './EditorArea.module.css';

interface EditorAreaProps {
  onOpenFile: () => void;
  onOpenFolder: () => void;
}

export default function EditorArea({ onOpenFile, onOpenFolder }: EditorAreaProps) {
  return (
    <main className={styles.area}>
      <Tabs />
      <div className={styles.editorWrapper}>
        <Editor onOpenFile={onOpenFile} onOpenFolder={onOpenFolder} />
      </div>
    </main>
  );
}
