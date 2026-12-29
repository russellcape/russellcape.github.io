import type { Job } from '../../types';
import styles from './Timeline.module.css';

/** Jobs in the order given, with the dates alongside. */
export function Timeline({ jobs }: { jobs: Job[] }) {
  return (
    <ul>
      {jobs.map(({ company, role, dates, detail, highlights }) => (
        <li key={company} className={styles.job}>
          <p className={styles.dates}>{dates}</p>
          <div>
            <h3 className={styles.company}>{company}</h3>
            <p className={styles.role}>{role}</p>
            {detail && <p className={styles.detail}>{detail}</p>}
            {highlights && (
              <ul className={styles.highlights}>
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
