import * as monaco from 'monaco-editor';

const THEME_NAME = 'vsweb-custom';

function cssVar(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function stripHash(hex: string): string {
  return hex.replace('#', '');
}

export function applyMonacoTheme(): void {
  const bg = cssVar('--editor-bg', cssVar('--color-bg', '#1e1e1e'));
  const fg = cssVar('--editor-fg', cssVar('--color-fg', '#d4d4d4'));
  const bg2 = cssVar('--color-bg-secondary', '#252526');
  const bg3 = cssVar('--color-bg-tertiary', '#2d2d2d');
  const border = cssVar('--color-border', '#3c3c3c');
  const hover = cssVar('--color-hover', '#2a2d2e');
  const accent = cssVar('--color-accent', '#007acc');

  const hlKeyword = cssVar('--hl-keyword', '#569cd6');
  const hlString = cssVar('--hl-string', '#ce9178');
  const hlComment = cssVar('--hl-comment', '#6a9955');
  const hlNumber = cssVar('--hl-number', '#b5cea8');
  const hlBuiltin = cssVar('--hl-builtin', '#4ec9b0');
  const hlType = cssVar('--hl-type', '#4ec9b0');
  const hlTitle = cssVar('--hl-title', '#dcdcaa');

  const isLight = bg === '#ffffff' || bg === '#fdf6e3' || bg === '#fbf1c7' ||
    bg === '#f8f8f2' || bg === '#faf4ed' || bg === '#f5f2f8' ||
    bg === '#fafafa' || bg === '#f8fafc' || bg === '#f5f5fa' ||
    bg === '#f9f9fb' || bg === '#f5f7fa' || bg === '#eff1f5' ||
    bg === '#fdf6e3' || bg.startsWith('#f');

  const base = isLight ? 'vs' : 'vs-dark';

  monaco.editor.defineTheme(THEME_NAME, {
    base,
    inherit: false,
    rules: [
      { token: 'comment', foreground: stripHash(hlComment), fontStyle: 'italic' },
      { token: 'comment.block', foreground: stripHash(hlComment), fontStyle: 'italic' },
      { token: 'comment.line', foreground: stripHash(hlComment), fontStyle: 'italic' },
      { token: 'comment.documentation', foreground: stripHash(hlComment), fontStyle: 'italic' },

      { token: 'keyword', foreground: stripHash(hlKeyword) },
      { token: 'keyword.control', foreground: stripHash(hlKeyword) },
      { token: 'keyword.declaration', foreground: stripHash(hlKeyword) },
      { token: 'keyword.operator', foreground: stripHash(hlKeyword) },

      { token: 'string', foreground: stripHash(hlString) },
      { token: 'string.quoted', foreground: stripHash(hlString) },
      { token: 'string.regexp', foreground: stripHash(hlString) },
      { token: 'string.template', foreground: stripHash(hlString) },

      { token: 'number', foreground: stripHash(hlNumber) },
      { token: 'constant.numeric', foreground: stripHash(hlNumber) },

      { token: 'type', foreground: stripHash(hlType) },
      { token: 'type.identifier', foreground: stripHash(hlBuiltin) },

      { token: 'function', foreground: stripHash(hlTitle) },
      { token: 'entity.name.function', foreground: stripHash(hlTitle) },
      { token: 'support.function', foreground: stripHash(hlTitle) },
      { token: 'entity.name.class', foreground: stripHash(hlType) },

      { token: 'identifier', foreground: stripHash(fg) },
      { token: 'delimiter', foreground: stripHash(fg) },
      { token: 'delimiter.bracket', foreground: stripHash(fg) },
      { token: 'delimiter.parenthesis', foreground: stripHash(fg) },

      { token: 'tag', foreground: stripHash(hlKeyword) },
      { token: 'attribute.name', foreground: stripHash(hlTitle) },
      { token: 'attribute.value', foreground: stripHash(hlString) },

      { token: 'variable', foreground: stripHash(fg) },
      { token: 'constant', foreground: stripHash(hlBuiltin) },

      { token: 'operator', foreground: stripHash(fg) },
      { token: 'operator.logical', foreground: stripHash(hlKeyword) },
      { token: 'operator.arithmetic', foreground: stripHash(fg) },

      { token: 'punctuation', foreground: stripHash(fg) },
      { token: 'punctuation.definition.string', foreground: stripHash(hlString) },
    ],
    colors: {
      'editor.background': bg,
      'editor.foreground': fg,
      'editorCursor.foreground': fg,
      'editor.selectionBackground': accent + '55',
      'editor.selectionHighlightBackground': accent + '33',
      'editor.lineHighlightBackground': hover,
      'editorLineNumber.foreground': border,
      'editorLineNumber.activeForeground': fg,
      'editorBracketMatch.background': 'transparent',
      'editorBracketMatch.border': border,
      'editorWidget.background': bg2,
      'editorWidget.border': border,
      'editorSuggestWidget.background': bg2,
      'editorSuggestWidget.border': border,
      'editorSuggestWidget.selectedBackground': hover,
      'editorHoverWidget.background': bg2,
      'editorHoverWidget.border': border,
      'input.background': bg,
      'input.foreground': fg,
      'input.border': border,
      'focusBorder': accent,
      'list.activeSelectionBackground': bg3,
      'list.activeSelectionForeground': fg,
      'list.hoverBackground': hover,
      'scrollbar.shadow': '#00000044',
      'scrollbarSlider.background': border + '88',
      'scrollbarSlider.hoverBackground': border,
      'scrollbarSlider.activeBackground': accent,
      'editorGutter.background': bg,
      'minimap.background': bg,
    },
  });

  monaco.editor.setTheme(THEME_NAME);
}
