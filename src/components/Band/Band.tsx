import type { ReactNode } from 'react';
import styles from './Band.module.css';

interface BandProps {
  children: ReactNode;
  as?: 'div' | 'header' | 'footer';
  tone?: 'plain' | 'tint' | 'blue' | 'night';
  /** 'none' lets the content set its own vertical spacing. */
  spacing?: 'normal' | 'none';
  /** Removes the top space when following a band of the same tone. */
  flushTop?: boolean;
}

/** A full-width strip of colour with centred content. */
export function Band({
  children,
  as: Tag = 'div',
  tone = 'plain',
  spacing = 'normal',
  flushTop = false,
}: BandProps) {
  const classes = [styles[tone], spacing === 'normal' && styles.spaced, flushTop && styles.flushTop];

  return (
    <Tag className={classes.filter(Boolean).join(' ')}>
      <div className={styles.inner}>{children}</div>
    </Tag>
  );
}
