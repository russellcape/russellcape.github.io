import type { Job } from '../../types';
import { Card } from '../Card/Card';
import styles from './Timeline.module.css';

/** Jobs in the order given, with the dates alongside. */
export function Timeline({ jobs }: { jobs: Job[] }) {
  return (
    <ul className={styles.list}>
      {jobs.map(({ company, role, dates, detail, highlights }) => (
        <Card as="li" key={company}>
          <div className={styles.job}>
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
          </div>
        </Card>
      ))}
    </ul>
  );
}
