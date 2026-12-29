import type { Detail } from '../../types';
import { Card } from '../Card/Card';
import styles from './DetailList.module.css';

/** A list of names with a short detail under each, such as courses. */
export function DetailList({ items }: { items: Detail[] }) {
  return (
    <Card>
      <ul className={styles.list}>
        {items.map(({ name, detail }) => (
          <li key={name}>
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.detail}>{detail}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
