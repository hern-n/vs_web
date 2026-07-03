import { useEditorStore } from '../../store/editorStore';
import { useConfigStore } from '../../store/configStore';
import WelcomePanel from '../panels/WelcomePanel';
import MonacoEditor from './MonacoEditor';
import styles from './Editor.module.css';

export default function Editor({
  onOpenFile,
  onOpenFolder,
}: {
  onOpenFile: () => void;
  onOpenFolder: () => void;
}) {
  const activeFile = useEditorStore(s => {
    const id = s.activeFileId;
    return id ? s.openFiles.find(f => f.id === id) : undefined;
  });
  const setContent = useEditorStore(s => s.setContent);
  const pendingReveal = useEditorStore(s => s.pendingReveal);
  const setPendingReveal = useEditorStore(s => s.setPendingReveal);
  const config = useConfigStore(s => s.config);
  const directoryHandle = useEditorStore(s => s.directoryHandle);

  if (!activeFile) {
    return (
      <div className={styles.wrapper}>
        <WelcomePanel onOpenFile={onOpenFile} onOpenFolder={onOpenFolder} folderOpen={!!directoryHandle} />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <MonacoEditor
        file={activeFile}
        config={config}
        pendingReveal={pendingReveal?.fileName === activeFile.name ? pendingReveal.line : null}
        onRevealDone={() => setPendingReveal(null)}
        onContentChange={(value) => setContent(activeFile.id, value)}
      />
    </div>
  );
}
