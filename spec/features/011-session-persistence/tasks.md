# Session Persistence — Tasks

## Completed
- [x] Create `lib/sessionStore.ts` with `sessionStorage` + `IndexedDB` wrappers
  - [x] `saveSession()` — stores open file names and active file name in `sessionStorage`
  - [x] `loadSession()` / `clearSession()` — read/clear session data
  - [x] `saveDirectoryHandle()` — stores `FileSystemDirectoryHandle` in IndexedDB
  - [x] `loadDirectoryHandle()` — retrieves handle from IndexedDB
  - [x] `clearIndexedDB()` — clears handles on fresh session
- [x] Modify `App.tsx` — restore session on mount
  - [x] If no session data → clear IndexedDB, start fresh
  - [x] If session exists → load directory handle, verify permission, re-read files, restore open tabs and active file
- [x] Modify `App.tsx` — save session on changes
  - [x] Watch `editorStore.openFiles` and `editorStore.activeFileId` → write to `sessionStorage`
- [x] Modify `handleOpenFolder` — save directory handle to IndexedDB after opening folder
- [x] Add `onCloseFolder` prop to `Explorer.tsx` — wired to `handleCloseFolder` callback
- [x] Add `onCloseFolder` prop to `Sidebar.tsx` — pass through from `App`
- [x] Add `handleCloseFolder` in `App.tsx` — check for dirty files, prompt to save, save each dirty file, close folder, clear session storage + IndexedDB
- [x] Build passes with 0 errors
