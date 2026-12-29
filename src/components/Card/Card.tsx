import type { CSSProperties, ReactNode } from 'react';
import type { Led } from '../../types';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  as?: 'div' | 'article' | 'li';
  led?: Led;
}

/** A bordered panel that glows in an LED colour when you point at it. */
export function Card({ children, as: Tag = 'div', led = 'blue' }: CardProps) {
  return (
    <Tag className={styles.card} style={{ '--led': `var(--led-${led})` } as CSSProperties}>
      {children}
    </Tag>
  );
}
