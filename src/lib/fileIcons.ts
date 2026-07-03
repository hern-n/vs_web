const iconMap: Record<string, string> = {
  js: 'JS',
  jsx: 'JSX',
  ts: 'TS',
  tsx: 'TSX',
  html: 'HTML',
  htm: 'HTML',
  css: 'CSS',
  scss: 'SCSS',
  less: 'LESS',
  json: 'JSON',
  md: 'MD',
  py: 'PY',
  rs: 'RS',
  go: 'GO',
  java: 'JAVA',
  c: 'C',
  cpp: 'CPP',
  h: 'H',
  yml: 'YML',
  yaml: 'YAML',
  toml: 'TOML',
  xml: 'XML',
  svg: 'SVG',
  txt: 'TXT',
  env: 'ENV',
  gitignore: 'GIT',
  sh: 'SH',
  bat: 'BAT',
  ps1: 'PS1',
  lock: 'LOCK',
  sql: 'SQL',
  rb: 'RB',
  php: 'PHP',
  swift: 'SWIFT',
  kt: 'KT',
  dart: 'DART',
  vue: 'VUE',
  svelte: 'SVELTE',
};

export function getFileIcon(filename: string): string {
  const parts = filename.split('.');
  if (parts.length < 2) return 'FILE';

  const ext = parts[parts.length - 1].toLowerCase();
  return iconMap[ext] || 'FILE';
}
