import { Card, Section } from '../../components';
import { site } from '../../data/site';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about" title="About">
      <Card>
        <div className={styles.text}>
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Card>
    </Section>
  );
}
