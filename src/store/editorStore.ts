import { create } from 'zustand';

interface OpenFile {
  id: string;
  name: string;
  content: string;
  language: string;
  handle: FileSystemFileHandle | null;
  isDirty: boolean;
}

interface SearchResult {
  file: string;
  line: number;
  column: number;
  content: string;
}

interface PendingReveal {
  fileName: string;
  line: number;
}

interface EditorState {
  openFiles: OpenFile[];
  activeFileId: string | null;
  directoryHandle: FileSystemDirectoryHandle | null;
  searchResults: SearchResult[];
  isSearching: boolean;
  searchQuery: string;
  pendingReveal: PendingReveal | null;

  openFile: (name: string, content: string, handle: FileSystemFileHandle | null) => void;
  closeFile: (id: string) => void;
  setActiveFile: (id: string) => void;
  setContent: (id: string, content: string) => void;
  markClean: (id: string) => void;
  setDirectoryHandle: (handle: FileSystemDirectoryHandle | null) => void;
  setSearchResults: (results: SearchResult[]) => void;
  setIsSearching: (value: boolean) => void;
  setSearchQuery: (query: string) => void;
  setPendingReveal: (reveal: PendingReveal | null) => void;

  getActiveFile: () => OpenFile | undefined;
  getNextFileId: (id: string) => string | null;
  getPrevFileId: (id: string) => string | null;
}

function detectLanguage(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  const langMap: Record<string, string> = {
    js: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    html: 'html',
    htm: 'html',
    css: 'css',
    scss: 'scss',
    less: 'less',
    json: 'json',
    md: 'markdown',
    py: 'python',
    rs: 'rust',
    go: 'go',
    java: 'java',
    c: 'c',
    cpp: 'cpp',
    h: 'c',
    yml: 'yaml',
    yaml: 'yaml',
    toml: 'toml',
    xml: 'xml',
    sql: 'sql',
    sh: 'shell',
    bat: 'bat',
    ps1: 'powershell',
    rb: 'ruby',
    php: 'php',
    swift: 'swift',
    kt: 'kotlin',
    dart: 'dart',
    vue: 'html',
    svelte: 'html',
  };
  return langMap[ext || ''] || 'plaintext';
}

let fileCounter = 0;

export const useEditorStore = create<EditorState>((set, get) => ({
  openFiles: [],
  activeFileId: null,
  directoryHandle: null,
  searchResults: [],
  isSearching: false,
  searchQuery: '',
  pendingReveal: null,

  openFile: (name, content, handle) => {
    const state = get();
    const existing = state.openFiles.find(f => f.name === name);

    if (existing) {
      set({ activeFileId: existing.id });
      return;
    }

    const id = `file_${++fileCounter}`;
    const language = detectLanguage(name);

    const newFile: OpenFile = {
      id,
      name,
      content,
      language,
      handle,
      isDirty: false,
    };

    set({
      openFiles: [...state.openFiles, newFile],
      activeFileId: id,
    });
  },

  closeFile: (id) => {
    const state = get();
    const index = state.openFiles.findIndex(f => f.id === id);
    if (index === -1) return;

    const newFiles = state.openFiles.filter(f => f.id !== id);

    let newActiveId = state.activeFileId;
    if (state.activeFileId === id) {
      if (newFiles.length > 0) {
        const nextIndex = Math.min(index, newFiles.length - 1);
        newActiveId = newFiles[nextIndex].id;
      } else {
        newActiveId = null;
      }
    }

    set({ openFiles: newFiles, activeFileId: newActiveId });
  },

  setActiveFile: (id) => {
    set({ activeFileId: id });
  },

  setContent: (id, content) => {
    set(state => ({
      openFiles: state.openFiles.map(f =>
        f.id === id ? { ...f, content, isDirty: true } : f
      ),
    }));
  },

  markClean: (id) => {
    set(state => ({
      openFiles: state.openFiles.map(f =>
        f.id === id ? { ...f, isDirty: false } : f
      ),
    }));
  },

  setDirectoryHandle: (handle) => {
    set({ directoryHandle: handle });
  },

  setSearchResults: (results) => {
    set({ searchResults: results });
  },

  setIsSearching: (value) => {
    set({ isSearching: value });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  setPendingReveal: (reveal) => {
    set({ pendingReveal: reveal });
  },

  getActiveFile: () => {
    const state = get();
    if (!state.activeFileId) return undefined;
    return state.openFiles.find(f => f.id === state.activeFileId);
  },

  getNextFileId: (id) => {
    const state = get();
    const index = state.openFiles.findIndex(f => f.id === id);
    if (index === -1 || index >= state.openFiles.length - 1) return null;
    return state.openFiles[index + 1].id;
  },

  getPrevFileId: (id) => {
    const state = get();
    const index = state.openFiles.findIndex(f => f.id === id);
    if (index <= 0) return null;
    return state.openFiles[index - 1].id;
  },
}));
