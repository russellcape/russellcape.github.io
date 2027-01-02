import type { CSSProperties, ReactNode } from 'react';
import type { TechIcon } from '../../types';
import styles from './Orbit.module.css';

interface OrbitProps {
  /** Shown in the circle at the centre. */
  children: ReactNode;
  inner: TechIcon[];
  outer: TechIcon[];
}

function Ring({ icons, className }: { icons: TechIcon[]; className: string }) {
  return (
    <div className={`${styles.ring} ${className}`}>
      {icons.map(({ name, shapes }, i) => (
        <div
          key={name}
          className={styles.slot}
          style={{ '--angle': `${(360 / icons.length) * i}deg` } as CSSProperties}
        >
          <div className={styles.upright}>
            <span className={styles.icon}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                {shapes.map(({ color, path }) => (
                  <path key={path} d={path} style={{ fill: color }} />
                ))}
              </svg>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Two rings of logos circling a picture in opposite directions. The logos are decorative. */
export function Orbit({ children, inner, outer }: OrbitProps) {
  return (
    <div className={styles.orbit}>
      <div className={styles.centre}>{children}</div>
      <div className={styles.rings} aria-hidden="true">
        <Ring icons={inner} className={styles.inner} />
        <Ring icons={outer} className={styles.outer} />
      </div>
    </div>
  );
}
