import { useState, useCallback, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { isFileSystemAccessSupported, openFile, openDirectory, saveFile, readDirectory } from './lib/fileSystem';
import { registerCommand } from './lib/commands';
import { saveSession, loadSession, saveDirectoryHandle, loadDirectoryHandle, clearIndexedDB, clearSession } from './lib/sessionStore';
import { useEditorStore } from './store/editorStore';
import { useConfigStore } from './store/configStore';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import ActivityBar from './components/sidebar/ActivityBar';
import Sidebar from './components/sidebar/Sidebar';
import EditorArea from './components/editor/EditorArea';
import StatusBar from './components/ui/StatusBar';
import UnsupportedBanner from './components/ui/UnsupportedBanner';
import ThemePicker from './components/ui/ThemePicker';
import styles from './App.module.css';

type ViewId = 'explorer' | 'search' | 'settings' | null;

function MainLayout() {
  const [activeView, setActiveView] = useState<ViewId>('explorer');
  const resizing = useRef(false);

  const editorStore = useEditorStore();
  const configStore = useConfigStore();
  const config = configStore.config;

  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-width', `${config.sidebarWidth}px`);
  }, [config.sidebarWidth]);

  useEffect(() => {
    const session = loadSession();
    if (!session) {
      clearIndexedDB();
      return;
    }
    (async () => {
      const handle = await loadDirectoryHandle();
      if (!handle) return;
      let perm = await handle.queryPermission({ mode: 'readwrite' });
      if (perm !== 'granted') {
        perm = await handle.requestPermission({ mode: 'readwrite' });
      }
      if (perm !== 'granted') return;
      editorStore.setDirectoryHandle(handle);
      await configStore.load(handle);
      const entries = await readDirectory(handle, 1, 1);
      if (!entries.ok) return;
      const nameSet = new Set(session.openFileNames);
      const fileEntries = entries.value.filter(e => e.kind === 'file' && nameSet.has(e.name));
      for (const fe of fileEntries) {
        try {
          const fileHandle = fe.handle as FileSystemFileHandle;
          const file = await fileHandle.getFile();
          const content = await file.text();
          editorStore.openFile(fe.name, content, fileHandle);
        } catch {}
      }
      if (session.activeFileName) {
        const match = editorStore.openFiles.find(f => f.name === session.activeFileName);
        if (match) editorStore.setActiveFile(match.id);
      }
    })();
  }, []);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    resizing.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const startX = e.clientX;
    const startWidth = config.sidebarWidth;

    const onMouseMove = (ev: MouseEvent) => {
      if (!resizing.current) return;
      const delta = ev.clientX - startX;
      const newWidth = Math.max(100, Math.min(600, startWidth + delta));
      document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
    };

    const onMouseUp = () => {
      if (!resizing.current) return;
      resizing.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      const finalWidth = parseInt(document.documentElement.style.getPropertyValue('--sidebar-width'), 10);
      if (!isNaN(finalWidth) && finalWidth !== config.sidebarWidth) {
        configStore.updateConfig({ sidebarWidth: finalWidth });
      }
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }, [config.sidebarWidth, configStore]);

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
      await configStore.load(result.value);
      await saveDirectoryHandle(result.value);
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

  const handleCloseFolder = useCallback(async () => {
    const dirtyFiles = editorStore.openFiles.filter(f => f.isDirty);
    if (dirtyFiles.length > 0) {
      const ok = window.confirm(
        `Hay ${dirtyFiles.length} archivo${dirtyFiles.length > 1 ? 's' : ''} sin guardar. ¿Guardar antes de cerrar la carpeta?`
      );
      if (ok) {
        for (const file of dirtyFiles) {
          if (file.handle) {
            const r = await saveFile(file.handle, file.content);
            if (r.ok) editorStore.markClean(file.id);
          } else if (editorStore.directoryHandle) {
            try {
              const fh = await editorStore.directoryHandle.getFileHandle(file.name, { create: true });
              const r = await saveFile(fh, file.content);
              if (r.ok) editorStore.markClean(file.id);
            } catch {}
          }
        }
      }
    }
    editorStore.setDirectoryHandle(null);
    useEditorStore.setState({ openFiles: [], activeFileId: null });
    clearSession();
    clearIndexedDB();
  }, [editorStore]);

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

  useEffect(() => {
    if (editorStore.openFiles.length > 0) {
      saveSession(
        editorStore.openFiles.map(f => f.name),
        editorStore.activeFileId
          ? editorStore.openFiles.find(f => f.id === editorStore.activeFileId)?.name ?? null
          : null,
      );
    }
  }, [editorStore.openFiles, editorStore.activeFileId]);

  const supported = isFileSystemAccessSupported();

  return (
    <div className={styles.app}>
      {!supported && <UnsupportedBanner />}
      <div className={styles.layout}>
        <ActivityBar activeView={activeView} onViewChange={setActiveView} />
        <Sidebar activeView={activeView} onOpenFile={handleOpenFile} onOpenFolder={handleOpenFolder} onCloseFolder={handleCloseFolder} />
        {activeView && <div className={styles.resizeHandle} onMouseDown={handleResizeStart} />}
        <EditorArea onOpenFile={handleOpenFile} onOpenFolder={handleOpenFolder} />
      </div>
      <StatusBar onSave={handleSave} />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/themes" element={<ThemePicker />} />
      </Routes>
      <Analytics />
    </>
  );
}
