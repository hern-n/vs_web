import { useEffect, useRef, useCallback } from 'react';
import * as monaco from 'monaco-editor';

interface UseMonacoOptions {
  language?: string;
  value?: string;
  theme?: string;
  fontFamily?: string;
  fontSize?: number;
  tabSize?: number;
  wordWrap?: 'on' | 'off' | 'wordWrapColumn';
  lineNumbers?: 'on' | 'off' | 'relative';
  minimap?: boolean;
  onChange?: (value: string) => void;
}

export function useMonaco(containerRef: React.RefObject<HTMLDivElement | null>, options: UseMonacoOptions) {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const onChangeRef = useRef(options.onChange);
  const suppressChangeRef = useRef(false);

  onChangeRef.current = options.onChange;

  useEffect(() => {
    if (!containerRef.current) return;

    const editor = monaco.editor.create(containerRef.current, {
      value: options.value || '',
      language: options.language || 'plaintext',
      theme: options.theme || 'vs-dark',
      fontFamily: options.fontFamily,
      fontSize: options.fontSize,
      tabSize: options.tabSize,
      wordWrap: options.wordWrap,
      lineNumbers: options.lineNumbers,
      minimap: { enabled: options.minimap ?? true },
      automaticLayout: true,
      scrollBeyondLastLine: false,
      renderWhitespace: 'selection',
      fontLigatures: true,
      bracketPairColorization: { enabled: true },
      autoClosingBrackets: 'always',
      autoClosingQuotes: 'always',
      formatOnPaste: true,
    });

    editorRef.current = editor;

    editor.onDidChangeModelContent(() => {
      if (suppressChangeRef.current) return;
      onChangeRef.current?.(editor.getValue());
    });

    return () => {
      editor.dispose();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const model = editor.getModel();
    if (model) {
      const currentValue = model.getValue();
      if (options.value !== undefined && options.value !== currentValue) {
        suppressChangeRef.current = true;
        model.setValue(options.value);
        suppressChangeRef.current = false;
      }
    }
  }, [options.value]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.updateOptions({
      theme: options.theme,
      fontFamily: options.fontFamily,
      fontSize: options.fontSize,
      tabSize: options.tabSize,
      wordWrap: options.wordWrap,
      lineNumbers: options.lineNumbers,
      minimap: { enabled: options.minimap ?? true },
    });

    const model = editor.getModel();
    if (model && options.language) {
      monaco.editor.setModelLanguage(model, options.language);
    }
  }, [options.language, options.theme, options.fontFamily, options.fontSize, options.tabSize, options.wordWrap, options.lineNumbers, options.minimap]);

  const revealLine = useCallback((line: number) => {
    const editor = editorRef.current;
    if (editor) {
      editor.revealLineInCenter(line);
      editor.setPosition({ lineNumber: line, column: 1 });
      editor.focus();
    }
  }, []);

  return { editor: editorRef, revealLine };
}
