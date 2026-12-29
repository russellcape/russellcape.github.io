import { useEffect, useState } from 'react';
import styles from './TypedLine.module.css';

const TYPE_MS = 65;
const DELETE_MS = 30;
const HOLD_MS = 1400;

const list = new Intl.ListFormat('en', { type: 'conjunction' });

interface TypedLineProps {
  prefix: string;
  phrases: string[];
}

/** Types each phrase in turn, then stops on the last one. */
export function TypedLine({ prefix, phrases }: TypedLineProps) {
  const last = phrases.length - 1;
  const [reducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [{ index, length, deleting }, setState] = useState(() =>
    reducedMotion
      ? { index: last, length: phrases[last].length, deleting: false }
      : { index: 0, length: 0, deleting: false },
  );

  const phrase = phrases[index];
  const typed = length === phrase.length;
  const finished = typed && index === last;

  useEffect(() => {
    if (finished) return;

    const delay = deleting ? DELETE_MS : typed ? HOLD_MS : TYPE_MS;
    const timer = setTimeout(() => {
      if (deleting && length === 0) setState({ index: index + 1, length: 0, deleting: false });
      else if (deleting) setState({ index, length: length - 1, deleting });
      else if (typed) setState({ index, length, deleting: true });
      else setState({ index, length: length + 1, deleting });
    }, delay);

    return () => clearTimeout(timer);
  }, [index, length, deleting, typed, finished]);

  return (
    <p className={styles.line}>
      {/* Screen readers get the whole sentence instead of single letters. */}
      <span className={styles.hidden}>{`${prefix} ${list.format(phrases)}.`}</span>
      <span aria-hidden="true">
        {prefix} <span className={styles.typed}>{phrase.slice(0, length)}</span>
        <span className={styles.cursor} />
      </span>
    </p>
  );
}
