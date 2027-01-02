import { X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Screenshot } from '../../types';
import styles from './ScreenshotList.module.css';

/** Captioned screenshots that open larger, over the page. Tall ones, from phones, are narrower. */
export function ScreenshotList({ screenshots }: { screenshots: Screenshot[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(screenshots[0]);

  function open(screenshot: Screenshot) {
    setOpened(screenshot);
    viewer.current?.showModal();
  }

  return (
    <>
      <ul className={styles.list}>
        {screenshots.map((screenshot) => {
          const { src, width, height, alt, caption } = screenshot;
          return (
            <li key={src} className={height > width * 1.5 ? styles.phone : styles.wide}>
              <figure className={styles.figure}>
                <button
                  type="button"
                  className={styles.open}
                  aria-label={`Enlarge: ${alt}`}
                  onClick={() => open(screenshot)}
                >
                  <img src={src} width={width} height={height} alt="" loading="lazy" className={styles.image} />
                </button>
                <figcaption className={styles.caption}>{caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {/* The browser closes it on Escape, and returns focus to the screenshot. */}
      <dialog ref={viewer} className={styles.viewer} aria-label={opened.caption} onClick={() => viewer.current?.close()}>
        <button type="button" className={styles.close} aria-label="Close">
          <X aria-hidden="true" />
        </button>
        <img src={opened.src} width={opened.width} height={opened.height} alt={opened.alt} className={styles.enlarged} />
      </dialog>
    </>
  );
}
