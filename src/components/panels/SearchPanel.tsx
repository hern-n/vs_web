import { useState, useCallback, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import styles from './SearchPanel.module.css';

export default function SearchPanel() {
  const [query, setQuery] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const searchResults = useEditorStore(s => s.searchResults);
  const isSearching = useEditorStore(s => s.isSearching);
  const setSearchResults = useEditorStore(s => s.setSearchResults);
  const setIsSearching = useEditorStore(s => s.setIsSearching);
  const directoryHandle = useEditorStore(s => s.directoryHandle);
  const openFile = useEditorStore(s => s.openFile);
  const setPendingReveal = useEditorStore(s => s.setPendingReveal);

  const handleSearch = useCallback(async (q: string) => {
    if (!q.trim() || !directoryHandle) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);

    try {
      const results: { file: string; line: number; column: number; content: string }[] = [];

      for await (const entry of directoryHandle.values()) {
        if (entry.kind === 'file') {
          const fileHandle = entry as FileSystemFileHandle;
          const file = await fileHandle.getFile();
          const text = await file.text();
          const lines = text.split('\n');

          for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            let searchContent = line;
            let searchQuery = q;

            if (!caseSensitive) {
              searchContent = line.toLowerCase();
              searchQuery = q.toLowerCase();
            }

            let found = searchContent.includes(searchQuery);
            if (found && wholeWord) {
              const regex = new RegExp(`\\b${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
              found = regex.test(searchContent);
            }

            if (found) {
              const col = line.toLowerCase().indexOf(searchQuery) + 1;
              results.push({
                file: entry.name,
                line: i + 1,
                column: col,
                content: line.trim(),
              });
            }
          }
        }
      }

      setSearchResults(results);
    } catch (e) {
      console.error('Error en búsqueda:', e);
    } finally {
      setIsSearching(false);
    }
  }, [caseSensitive, wholeWord, directoryHandle, setSearchResults, setIsSearching]);

  const handleResultClick = useCallback(async (fileName: string, line: number) => {
    if (!directoryHandle) return;

    for await (const entry of directoryHandle.values()) {
      if (entry.kind === 'file' && entry.name === fileName) {
        const fileHandle = entry as FileSystemFileHandle;
        const file = await fileHandle.getFile();
        const content = await file.text();
        openFile(fileName, content, fileHandle);
        setPendingReveal({ fileName, line });
        break;
      }
    }
  }, [directoryHandle, openFile, setPendingReveal]);

  const handleInputChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => handleSearch(value), 300);
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>BUSCAR</div>
      <div className={styles.inputGroup}>
        <input
          className={styles.input}
          type="text"
          placeholder="Buscar en archivos..."
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
        />
        <div className={styles.toggles}>
          <button
            className={`${styles.toggle} ${caseSensitive ? styles.toggleActive : ''}`}
            onClick={() => setCaseSensitive(!caseSensitive)}
            title="Mayúsculas/minúsculas"
          >
            Aa
          </button>
          <button
            className={`${styles.toggle} ${wholeWord ? styles.toggleActive : ''}`}
            onClick={() => setWholeWord(!wholeWord)}
            title="Palabra completa"
          >
            ab
          </button>
        </div>
      </div>

      <div className={styles.results}>
        {isSearching && <div className={styles.status}>Buscando...</div>}
        {!isSearching && searchResults.length === 0 && query && (
          <div className={styles.status}>Sin resultados</div>
        )}
        {searchResults.length > 0 && !isSearching && (
          <div className={styles.resultCount}>
            {searchResults.length} resultados
          </div>
        )}
        {searchResults.map((r, i) => (
          <div
            key={i}
            className={styles.resultItem}
            onClick={() => handleResultClick(r.file, r.line)}
          >
            <span className={styles.resultFile}>{r.file}</span>
            <span className={styles.resultLine}>:{r.line}</span>
            <span className={styles.resultContent}>{r.content}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
