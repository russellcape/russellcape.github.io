import type { Skill } from '../../types';
import { Badge } from '../Badge/Badge';
import { Card } from '../Card/Card';
import { TagList } from '../TagList/TagList';
import styles from './SkillGrid.module.css';

export function SkillGrid({ skills }: { skills: Skill[] }) {
  return (
    <ul className={styles.grid}>
      {skills.map(({ name, tools, note }) => (
        <Card as="li" key={name}>
          <div className={styles.content}>
            <h3 className={styles.name}>{name}</h3>
            {tools.length > 0 && <TagList tags={tools} />}
            {note && <Badge>{note}</Badge>}
          </div>
        </Card>
      ))}
    </ul>
  );
}
