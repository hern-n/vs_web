# Session Persistence — Spec

## Acceptance Criteria

### Session save
- [x] Opening a folder saves the `FileSystemDirectoryHandle` to IndexedDB
- [x] Opening files updates `sessionStorage` with the list of open file names
- [x] Switching active tab updates `sessionStorage` with the active file name
- [x] Closing a tab updates `sessionStorage` with the remaining file names

### Session restore
- [x] On page reload (F5), the previously opened folder is restored
- [x] All previously open editor tabs are restored (files re-read from disk)
- [x] The previously active tab is focused
- [x] If the directory handle permission was revoked, no restoration occurs (no error)
- [x] Config (`config.json`) is loaded for the restored folder

### Session boundary
- [x] Opening a new tab (no prior session) starts fresh — IndexedDB is cleared
- [x] Closing the browser tab and re-opening the page starts fresh
- [x] No `localStorage` or cookies used for session data

### Close folder
- [x] "Cerrar carpeta" context menu action checks for dirty files
- [x] If dirty files exist, `confirm()` dialog asks user whether to save before closing
- [x] If confirmed, all dirty files are saved before the folder is closed
- [x] Folder is closed: `directoryHandle = null`, `openFiles = []`, `activeFileId = null`
- [x] Session storage (`sessionStorage` + IndexedDB) is cleared after closing folder
- [x] No confirm dialog if no dirty files — folder closes immediately

### Edge cases
- [x] If a file was deleted between reloads, it is silently skipped (not opened)
- [x] File content is always read fresh from disk on restore (no stale cache)
