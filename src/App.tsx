import { useState, useCallback, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { isFileSystemAccessSupported, openFile, openDirectory, saveFile } from './lib/fileSystem';
import { registerCommand } from './lib/commands';
import { useEditorStore } from './store/editorStore';
import { useConfigStore } from './store/configStore';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import EditorArea from './components/EditorArea';
import StatusBar from './components/StatusBar';
import UnsupportedBanner from './components/UnsupportedBanner';
import ThemePicker from './components/ThemePicker';
import styles from './App.module.css';

type ViewId = 'explorer' | 'search' | 'settings' | null;

function MainLayout() {
  const [activeView, setActiveView] = useState<ViewId>('explorer');

  const editorStore = useEditorStore();
  const configStore = useConfigStore();

  const handleOpenFile = useCallback(async () => {
    const result = await openFile();
    if (result.ok) {
      editorStore.openFile(result.value.name, result.value.content, result.value.handle);
    }
  }, []);

  const handleOpenFolder = useCallback(async () => {
    const result = await openDirectory();
    if (result.ok) {
      editorStore.setDirectoryHandle(result.value);
      configStore.load(result.value);
    }
  }, []);

  const handleSave = useCallback(async () => {
    const activeFile = editorStore.getActiveFile();
    if (activeFile?.handle) {
      const result = await saveFile(activeFile.handle, activeFile.content);
      if (result.ok) {
        editorStore.markClean(activeFile.id);
      }
    } else if (activeFile) {
      const dirHandle = editorStore.directoryHandle;
      if (dirHandle) {
        const fileHandle = await dirHandle.getFileHandle(activeFile.name, { create: true });
        const result = await saveFile(fileHandle, activeFile.content);
        if (result.ok) {
          editorStore.markClean(activeFile.id);
        }
      }
    }
  }, []);

  const handleOpenConfig = useCallback(async () => {
    const dirHandle = editorStore.directoryHandle;
    if (dirHandle) {
      try {
        const handle = await dirHandle.getFileHandle('config.json');
        const file = await handle.getFile();
        const content = await file.text();
        editorStore.openFile('config.json', content, handle);
        setActiveView('explorer');
      } catch {
        const handle = await dirHandle.getFileHandle('config.json', { create: true });
        const defaultConfig = JSON.stringify(configStore.config, null, 2);
        const writable = await handle.createWritable();
        await writable.write(defaultConfig);
        await writable.close();
        editorStore.openFile('config.json', defaultConfig, handle);
      }
    }
  }, []);

  const handleFind = useCallback(() => {
    setActiveView('search');
  }, []);

  const handleNextTab = useCallback(() => {
    const id = editorStore.activeFileId;
    if (id) {
      const nextId = editorStore.getNextFileId(id);
      if (nextId) editorStore.setActiveFile(nextId);
    }
  }, []);

  const handlePrevTab = useCallback(() => {
    const id = editorStore.activeFileId;
    if (id) {
      const prevId = editorStore.getPrevFileId(id);
      if (prevId) editorStore.setActiveFile(prevId);
    }
  }, []);

  const handleCloseTab = useCallback(() => {
    const id = editorStore.activeFileId;
    if (id) editorStore.closeFile(id);
  }, []);

  useEffect(() => {
    registerCommand('save', handleSave);
    registerCommand('openFile', handleOpenFile);
    registerCommand('closeTab', handleCloseTab);
    registerCommand('nextTab', handleNextTab);
    registerCommand('prevTab', handlePrevTab);
    registerCommand('openConfig', handleOpenConfig);
    registerCommand('find', handleFind);
  }, [handleSave, handleOpenFile, handleCloseTab, handleNextTab, handlePrevTab, handleOpenConfig, handleFind]);

  useKeyboardShortcuts();

  const supported = isFileSystemAccessSupported();

  return (
    <div className={styles.app}>
      {!supported && <UnsupportedBanner />}
      <div className={styles.layout}>
        <ActivityBar activeView={activeView} onViewChange={setActiveView} />
        <Sidebar activeView={activeView} onOpenFile={handleOpenFile} onOpenFolder={handleOpenFolder} />
        <EditorArea onOpenFile={handleOpenFile} onOpenFolder={handleOpenFolder} />
      </div>
      <StatusBar onSave={handleSave} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />} />
      <Route path="/themes" element={<ThemePicker />} />
    </Routes>
  );
}
