import type { Screenshot } from '../../types';
import styles from './ScreenshotList.module.css';

/** Captioned screenshots. Tall ones, from phones, sit side by side. */
export function ScreenshotList({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <ul className={styles.list}>
      {screenshots.map(({ src, width, height, alt, caption }) => (
        <li key={src} className={height > width * 1.5 ? styles.phone : styles.wide}>
          <figure className={styles.figure}>
            <img src={src} width={width} height={height} alt={alt} loading="lazy" className={styles.image} />
            <figcaption className={styles.caption}>{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
