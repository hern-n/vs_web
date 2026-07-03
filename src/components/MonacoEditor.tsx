import { useRef, useEffect } from 'react';
import { useMonaco } from '../lib/useMonaco';
import type { UserConfig } from '../config/schema';
import styles from './MonacoEditor.module.css';

interface MonacoEditorProps {
  file: {
    id: string;
    name: string;
    content: string;
    language: string;
  };
  config: UserConfig;
  pendingReveal: number | null;
  onRevealDone: () => void;
  onContentChange: (value: string) => void;
}

export default function MonacoEditor({
  file,
  config,
  pendingReveal,
  onRevealDone,
  onContentChange,
}: MonacoEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const monacoTheme = config.theme.includes('-light') ? 'vs' : 'vs-dark';

  const { revealLine } = useMonaco(containerRef, {
    value: file.content,
    language: file.language,
    theme: monacoTheme,
    fontFamily: config.fontFamily,
    fontSize: config.fontSize,
    tabSize: config.tabSize,
    wordWrap: config.wordWrap,
    lineNumbers: config.lineNumbers,
    minimap: config.minimap,
    onChange: onContentChange,
  });

  useEffect(() => {
    if (pendingReveal !== null) {
      revealLine(pendingReveal);
      onRevealDone();
    }
  }, [pendingReveal, revealLine, onRevealDone]);

  return <div ref={containerRef} className={styles.container} />;
}
