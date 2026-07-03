import { useEffect, useRef } from 'react';
import styles from './ContextMenu.module.css';

interface MenuItem {
  label: string;
  action: () => void;
  separator?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: MenuItem[];
  onClose: () => void;
}

export default function ContextMenu({ x, y, items, onClose }: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', keyHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', keyHandler);
    };
  }, [onClose]);

  return (
    <div ref={ref} className={styles.menu} style={{ left: x, top: y }}>
      {items.map((item, i) => (
        <div key={i}>
          {item.separator && <div className={styles.separator} />}
          <div
            className={styles.item}
            onClick={() => {
              item.action();
              onClose();
            }}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
