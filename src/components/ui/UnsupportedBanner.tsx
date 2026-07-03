import styles from './UnsupportedBanner.module.css';

export default function UnsupportedBanner() {
  return (
    <div className={styles.banner}>
      <p>
        ⚠️ VS Web requiere Chromium (Chrome, Edge o Brave) para acceder a archivos locales.
        La funcionalidad de edición de archivos no estará disponible en este navegador.
      </p>
    </div>
  );
}
