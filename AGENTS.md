# VS Web — Agent instructions

## Commands

```bash
npm run dev       # Vite dev server with HMR
npm run build     # tsc -b && vite build (typecheck before bundling)
npm run preview   # vite preview (serve production build)
npm run lint      # eslint src/
npm run format    # prettier --write src/
```

No test command or test deps exist.

## Architecture

- **Entrypoint:** `index.html` → `src/main.tsx` (configures Monaco workers) → `src/App.tsx` (routes `/` + `/themes`)
- **State:** Two Zustand stores — `src/store/editorStore.ts` (files, tabs, search) and `src/store/configStore.ts` (settings, theme)
- **FS abstraction:** `src/lib/fileSystem.ts` wraps File System Access API; all async functions return `Result<T>` = `{ ok: true, value: T } | { ok: false, error: string }`
- **Commands/Keyboard:** Pattern in `src/lib/commands.ts` (Map<string, Function>) + `src/lib/keybindings.ts` (parseKey + defaultKeyMap). Hooks registered in `App.tsx` via `registerCommand()`
- **Theme system:** CSS custom properties on `[data-theme='...']` on `<html>`. Monaco theme generated dynamically in `src/lib/monacoTheme.ts` by reading `--hl-*` vars from DOM

## Conventions

- UI strings in **Spanish**; types/interfaces in **English**
- `camelCase` variables/functions, `PascalCase` components/types
- One component per file: `Foo.tsx` + `Foo.module.css`
- Imports order: externals → locals → styles (no barrel index imports)
- Monaco workers imported with `?worker` suffix in `main.tsx`
- Monaco chunked separately in `vite.config.ts`: `manualChunks: { monaco: ['monaco-editor'] }`
- `config.json` is gitignored (user file, created in opened directory)

## Constraints

- **Chromium only** — requires `showOpenFilePicker`/`showDirectoryPicker` (use `isFileSystemAccessSupported()`)
- **No backend** — no server, DB, serverless functions, Node.js deps in prod
- **No extensions, terminal, Git, or user accounts** — all strictly out of scope
- SPA routing via BrowserRouter + Vercel rewrites `/*` → `/index.html`
- Assets cached immutable: `Cache-Control: max-age=31536000`
- Formatting: trailing commas, single quotes, 120 print width, 2-space tabs

## Spec-Driven Development

Features live in `spec/features/NNN-name/` with three files: `spec.md` (specification), `plan.md` (approach), `tasks.md` (checklist). Foundation docs in `spec/constitution/`.
