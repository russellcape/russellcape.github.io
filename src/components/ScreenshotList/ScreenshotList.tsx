import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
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

  /** Goes forward or back, and around from the last one to the first. */
  function move(step: 1 | -1) {
    setOpened((current) => {
      const index = screenshots.indexOf(current) + step;
      return screenshots[(index + screenshots.length) % screenshots.length];
    });
  }

  function handleArrowClick(event: MouseEvent, step: 1 | -1) {
    // A click anywhere else closes the viewer.
    event.stopPropagation();
    move(step);
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Alt and an arrow is the browser's own shortcut for back and forward.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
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
      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-label={opened.caption}
        onClick={() => viewer.current?.close()}
        onKeyDown={handleKeyDown}
      >
        <button type="button" className={styles.close} aria-label="Close">
          <X aria-hidden="true" />
        </button>
        {screenshots.length > 1 && (
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous screenshot"
            onClick={(event) => handleArrowClick(event, -1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        <div className={styles.picture}>
          {/* The key stops the last picture from showing, stretched, while the next one loads. */}
          <img
            key={opened.src}
            src={opened.src}
            width={opened.width}
            height={opened.height}
            alt={opened.alt}
            className={styles.enlarged}
          />
        </div>
        {screenshots.length > 1 && (
          <button
            type="button"
            className={styles.arrow}
            aria-label="Next screenshot"
            onClick={(event) => handleArrowClick(event, 1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        )}
      </dialog>
    </>
  );
}
