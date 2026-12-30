import { Card, Section } from '../../components';
import { site } from '../../data/site';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about" title="About">
      <div className={styles.layout}>
        <Card>
          <div className={styles.text}>
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Card>
        <Card>
          <dl className={styles.facts}>
            {site.facts.map(({ label, value, icon: Icon }) => (
              <div key={label} className={styles.fact}>
                <Icon className={styles.icon} aria-hidden="true" />
                <dt className={styles.label}>{label}</dt>
                <dd className={styles.value}>{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </Section>
  );
}
