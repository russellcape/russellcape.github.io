import type { Detail } from '../../types';
import { Badge } from '../Badge/Badge';
import styles from './DetailList.module.css';

/** A list of names with a short detail under each, such as skills or courses. */
export function DetailList({ items }: { items: Detail[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ name, detail, highlight }) => (
        <li key={name}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.detail}>{highlight ? <Badge>{detail}</Badge> : detail}</p>
        </li>
      ))}
    </ul>
  );
}
