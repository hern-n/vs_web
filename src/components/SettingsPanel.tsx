import { useConfigStore } from '../store/configStore';
import styles from './SettingsPanel.module.css';

export default function SettingsPanel() {
  const config = useConfigStore(s => s.config);
  const updateConfig = useConfigStore(s => s.updateConfig);
  const save = useConfigStore(s => s.save);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>CONFIGURACIÓN</div>
      <div className={styles.body}>
        <label className={styles.field}>
          <span className={styles.label}>Tema</span>
          <select
            className={styles.select}
            value={config.theme}
            onChange={(e) => updateConfig({ theme: e.target.value as 'dark' | 'light' })}
          >
            <option value="dark">Oscuro</option>
            <option value="light">Claro</option>
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Fuente</span>
          <input
            className={styles.input}
            value={config.fontFamily}
            onChange={(e) => updateConfig({ fontFamily: e.target.value })}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Tamaño de fuente</span>
          <input
            className={styles.input}
            type="number"
            min={8}
            max={72}
            value={config.fontSize}
            onChange={(e) => updateConfig({ fontSize: Number(e.target.value) })}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Tamaño de tab</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            max={8}
            value={config.tabSize}
            onChange={(e) => updateConfig({ tabSize: Number(e.target.value) })}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Word Wrap</span>
          <select
            className={styles.select}
            value={config.wordWrap}
            onChange={(e) => updateConfig({ wordWrap: e.target.value as 'on' | 'off' | 'wordWrapColumn' })}
          >
            <option value="off">Off</option>
            <option value="on">On</option>
            <option value="wordWrapColumn">Word Wrap Column</option>
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Números de línea</span>
          <select
            className={styles.select}
            value={config.lineNumbers}
            onChange={(e) => updateConfig({ lineNumbers: e.target.value as 'on' | 'off' | 'relative' })}
          >
            <option value="on">On</option>
            <option value="off">Off</option>
            <option value="relative">Relative</option>
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Minimap</span>
          <input
            className={styles.checkbox}
            type="checkbox"
            checked={config.minimap}
            onChange={(e) => updateConfig({ minimap: e.target.checked })}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Ancho del panel lateral</span>
          <input
            className={styles.input}
            type="number"
            min={100}
            max={600}
            value={config.sidebarWidth}
            onChange={(e) => updateConfig({ sidebarWidth: Number(e.target.value) })}
          />
        </label>

        <button className={styles.saveBtn} onClick={() => save()}>
          Guardar configuración
        </button>
      </div>
    </div>
  );
}
