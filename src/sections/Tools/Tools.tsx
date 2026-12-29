import { Card, Section } from '../../components';
import { tools } from '../../data/tools';
import styles from './Tools.module.css';

export function Tools() {
  return (
    <Section id="tools" title="Other Tools and Technologies">
      <Card>
        <ul className={styles.list}>
          {tools.map(({ name, icon: Icon }) => (
            <li key={name} className={styles.tool}>
              <Icon className={styles.icon} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  );
}
