import { useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConfigStore } from '../../store/configStore';
import { THEMES, type ThemeDef } from '../../styles/themes/tokens';
import { PaletteIcon } from '../../icons';
import styles from './ThemePicker.module.css';

const PYTHON_SNIPPET = `import os
from datetime import datetime

def greet(name: str) -> str:
    # Returns a greeting
    return f"Hello, {name}!"

class Calculator:
    def __init__(self):
        self.history = []

    def add(self, a: int, b: int) -> int:
        result = a + b
        self.history.append(result)
        return result

if __name__ == "__main__":
    calc = Calculator()
    print(calc.add(3, 4))  # 7
    print(greet("World"))
`;

function tokenizePython(line: string): { text: string; className: string }[] {
  const tokens: { text: string; className: string }[] = [];
  let remaining = line;

  while (remaining.length > 0) {
    let matched = false;

    const titleDef = remaining.match(/^(def|class)\s+(\w+)/);
    if (titleDef) {
      tokens.push({ text: titleDef[1], className: 'keyword' });
      const between = remaining.slice(titleDef[1].length, titleDef[0].length - titleDef[2].length);
      tokens.push({ text: between, className: 'plain' });
      tokens.push({ text: titleDef[2], className: 'title' });
      remaining = remaining.slice(titleDef[0].length);
      matched = true;
    }

    if (!matched) {
      const titleFn = remaining.match(/^(function|const|let|var)\s+(\w+)/);
      if (titleFn) {
        tokens.push({ text: titleFn[1], className: 'keyword' });
        const between = remaining.slice(titleFn[1].length, titleFn[0].length - titleFn[2].length);
        tokens.push({ text: between, className: 'plain' });
        tokens.push({ text: titleFn[2], className: 'title' });
        remaining = remaining.slice(titleFn[0].length);
        matched = true;
      }
    }

    if (!matched) {
      const patterns: { regex: RegExp; className: string }[] = [
        { regex: /^\/\/.*/, className: 'comment' },
        { regex: /^#.*/, className: 'comment' },
        { regex: /^(import|from|export|default|function|const|let|var|class|def|if|else|return|for|while|try|except|not|in|is|None|True|False|and|or|with|as|yield|lambda|pass|break|continue)\b/, className: 'keyword' },
        { regex: /^(string|number|boolean|void|Props|str|int|float|bool|list|dict|tuple|set|Optional|Any|Callable|Union)\b/, className: 'type' },
        { regex: /^(React|__all__)\b/, className: 'builtin' },
        { regex: /^"[^"]*"/, className: 'string' },
        { regex: /^'[^']*'/, className: 'string' },
        { regex: /^`[^`]*`/, className: 'string' },
        { regex: /^\$\{[^}]*\}/, className: 'string' },
        { regex: /^\b\d+(?:\.\d+)?\b/, className: 'number' },
        { regex: /^([A-Z]\w*)(?=\s*[:{])/, className: 'type' },
        { regex: /^(\w+)(?=\s*:)/, className: 'attr' },
      ];
      for (const { regex, className } of patterns) {
        const m = regex.exec(remaining);
        if (m) {
          tokens.push({ text: m[0], className });
          remaining = remaining.slice(m[0].length);
          matched = true;
          break;
        }
      }
    }

    if (!matched) {
      tokens.push({ text: remaining[0], className: 'plain' });
      remaining = remaining.slice(1);
    }
  }

  return tokens;
}

function MiniPreview({ theme }: { theme: ThemeDef }) {
  const miniColors = {
    '--mini-bg': theme.colors['--color-bg'] || '#000',
    '--mini-fg': theme.colors['--color-fg'] || '#fff',
    '--mini-accent': theme.colors['--color-accent'] || '#888',
    '--mini-border': theme.colors['--color-border'] || '#333',
    '--mini-sidebar': theme.colors['--color-bg-secondary'] || '#111',
    '--mini-card': theme.colors['--color-bg-tertiary'] || '#1a1a1a',
    '--mini-status': theme.colors['--status-bar-bg'] || '#888',
    '--mini-status-fg': theme.colors['--status-bar-fg'] || '#000',
  };

  return (
    <div className={styles.miniPreview} style={miniColors as React.CSSProperties}>
      <div className={styles.miniActivityBar} />
      <div className={styles.miniContent}>
        <div className={styles.miniSidebar}>
          <div className={styles.miniSidebarItem} />
          <div className={styles.miniSidebarItem} />
          <div className={styles.miniSidebarItem} style={{ width: '60%' }} />
        </div>
        <div className={styles.miniEditor}>
          <div className={styles.miniCard}>
            <div className={styles.miniCardLine} style={{ width: '70%' }} />
            <div className={styles.miniCardLine} style={{ width: '50%' }} />
          </div>
        </div>
      </div>
      <div className={styles.miniStatusBar} />
    </div>
  );
}

function CodePreview({ theme: _theme }: { theme: ThemeDef }) {
  const lines = PYTHON_SNIPPET.split('\n');

  return (
    <pre className={styles.codePreview}>
      {lines.map((line, i) => {
        const tokens = tokenizePython(line);
        return (
          <code key={i} className={styles.codeLine}>
            {tokens.map((t, j) => (
              <span key={j} className={styles[`token${t.className}`] || ''}>{t.text}</span>
            ))}
            {'\n'}
          </code>
        );
      })}
    </pre>
  );
}

export default function ThemePicker() {
  const navigate = useNavigate();
  const config = useConfigStore(s => s.config);
  const updateConfig = useConfigStore(s => s.updateConfig);
  const scrollRef = useRef<HTMLDivElement>(null);

  const groupedThemes = useMemo(() => {
    const groups: { family: string; dark: ThemeDef; light: ThemeDef }[] = [];
    for (let i = 0; i < THEMES.length; i += 2) {
      groups.push({
        family: THEMES[i].name,
        dark: THEMES[i],
        light: THEMES[i + 1],
      });
    }
    return groups;
  }, []);

  const scrollToTheme = useCallback((themeId: string) => {
    const el = document.getElementById(`theme-${themeId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const applyTheme = useCallback((themeId: string) => {
    const scrollY = window.scrollY;
    updateConfig({ theme: themeId });
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollY);
    });
  }, [updateConfig]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <h1 className={styles.title}>
          <PaletteIcon size={24} />
          Temas de color
        </h1>
      </header>

      <nav className={styles.index}>
        {groupedThemes.map(({ family, dark }) => (
          <button
            key={dark.id}
            className={`${styles.indexItem} ${config.theme === dark.id || config.theme === dark.id.replace('-light', '') ? styles.indexActive : ''}`}
            onClick={() => scrollToTheme(dark.id)}
          >
            {family}
          </button>
        ))}
      </nav>

      <div className={styles.gallery} ref={scrollRef}>
        <div className={styles.galleryInner}>
          {groupedThemes.map(({ family, dark, light }) => (
            <div key={dark.id} className={styles.themeGroup}>
              <div id={`theme-${dark.id}`} className={styles.themeBlock} data-theme={dark.id}>
                <div className={styles.themeName}>{family}</div>
                <div className={styles.previewRow}>
                  <MiniPreview theme={dark} />
                  <CodePreview theme={dark} />
                </div>
                <button
                  className={`${styles.applyBtn} ${config.theme === dark.id ? styles.applied : ''}`}
                  onClick={() => applyTheme(dark.id)}
                >
                  {config.theme === dark.id ? '✓ Aplicado' : 'Aplicar este tema'}
                </button>
              </div>

              <div id={`theme-${light.id}`} className={styles.themeBlock} data-theme={light.id}>
                <div className={styles.themeName}>{family} - light</div>
                <div className={styles.previewRow}>
                  <MiniPreview theme={light} />
                  <CodePreview theme={light} />
                </div>
                <button
                  className={`${styles.applyBtn} ${config.theme === light.id ? styles.applied : ''}`}
                  onClick={() => applyTheme(light.id)}
                >
                  {config.theme === light.id ? '✓ Aplicado' : 'Aplicar este tema'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
