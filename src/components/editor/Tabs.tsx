import { useEditorStore } from '../../store/editorStore';
import Tab from './Tab';
import styles from './Tabs.module.css';

export default function Tabs() {
  const openFiles = useEditorStore(s => s.openFiles);
  const activeFileId = useEditorStore(s => s.activeFileId);
  const setActiveFile = useEditorStore(s => s.setActiveFile);
  const closeFile = useEditorStore(s => s.closeFile);
  const markClean = useEditorStore(s => s.markClean);

  const handleClose = (id: string) => {
    const file = openFiles.find(f => f.id === id);
    if (file?.isDirty) {
      markClean(id);
    }
    closeFile(id);
  };

  if (openFiles.length === 0) return null;

  return (
    <div className={styles.tabs}>
      {openFiles.map(file => (
        <Tab
          key={file.id}
          name={file.name}
          isActive={file.id === activeFileId}
          isDirty={file.isDirty}
          onSelect={() => setActiveFile(file.id)}
          onClose={() => handleClose(file.id)}
        />
      ))}
    </div>
  );
}
