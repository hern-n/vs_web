import { FILE_ICONS, DEFAULT_FILE_GLYPH, type FileIconEntry } from './fileIconMap'

export function getFileIcon(filename: string): FileIconEntry {
  if (!filename.includes('.')) {
    return FILE_ICONS[filename.toLowerCase()] || { glyph: DEFAULT_FILE_GLYPH, color: '#b0b0b0' }
  }

  const firstDot = filename.indexOf('.')
  const firstExt = filename.slice(firstDot + 1).toLowerCase()
  if (FILE_ICONS[firstExt]) {
    return FILE_ICONS[firstExt]
  }

  const lastDot = filename.lastIndexOf('.')
  if (lastDot !== firstDot) {
    const lastExt = filename.slice(lastDot + 1).toLowerCase()
    if (FILE_ICONS[lastExt]) {
      return FILE_ICONS[lastExt]
    }
  }

  return { glyph: DEFAULT_FILE_GLYPH, color: '#b0b0b0' }
}
