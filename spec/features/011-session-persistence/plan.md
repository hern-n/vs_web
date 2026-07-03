# Session Persistence — Plan

## Goal
Preserve editor state across page reloads (F5) without using cookies or `localStorage` for session data. State is discarded when the browser tab is closed.

## Problem
- `FileSystemDirectoryHandle` and `FileSystemFileHandle` are not serializable to `sessionStorage`
- Without handles, re-opened files cannot be saved (no write capability)

## Solution

### Dual storage strategy

| Data | Storage | Survives reload | Cleared on tab close |
|------|---------|-----------------|----------------------|
| Open file names + active file | `sessionStorage` | Yes | Yes |
| `FileSystemDirectoryHandle` | `IndexedDB` | Yes | Yes* |

\* IndexedDB normally persists forever. We clear it on startup if `sessionStorage` has no session data, achieving the same effect.

### Files

**`lib/sessionStore.ts`** (new)
- `saveSession()`, `loadSession()`, `clearSession()` — `sessionStorage` CRUD
- `saveDirectoryHandle()`, `loadDirectoryHandle()`, `clearIndexedDB()` — `IndexedDB` CRUD

**`App.tsx`** (modified)
- `useEffect` on mount: detect fresh vs returning session, restore directory handle + tabs
- `useEffect` watching `openFiles` + `activeFileId`: persist tab names to `sessionStorage`
- `handleOpenFolder`: after successful folder open, save handle to IndexedDB
- `handleCloseFolder`: check dirty files, prompt to save, save if confirmed, close folder + clear session

**`Explorer.tsx`** (modified)
- Added `onCloseFolder` prop, called from context menu "Cerrar carpeta" action

**`Sidebar.tsx`** (modified)
- Added `onCloseFolder` prop, passed through to `Explorer`

### Restoration flow
1. On mount, check `sessionStorage` for `openFileNames`
2. If absent → `clearIndexedDB()`, return (fresh session)
3. If present → load `directoryHandle` from IndexedDB
4. Request read permission on handle
5. Set handle on `editorStore`, load config via `configStore.load()`
6. Read directory entries, match by name, re-open each file
7. Restore active file by name

### Close folder flow
1. User clicks "Cerrar carpeta" in Explorer context menu
2. Check `editorStore.openFiles` for `isDirty === true`
3. If dirty files exist → `window.confirm()` asking to save before closing
4. If confirmed → save each dirty file via `saveFile()`
5. `setDirectoryHandle(null)`, clear open files and active file
6. `clearSession()` + `clearIndexedDB()` — next reload starts fresh

### Limitations
- Files must be re-read from disk on reload (no stale content)
- If browser has revoked permission, restoration silently fails (user re-picks folder)
