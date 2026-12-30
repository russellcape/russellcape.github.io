import { ArrowUpRight, Mail } from 'lucide-react';
import { Band, Card, ParticleField, Section } from '../../components';
import { site } from '../../data/site';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Band as="footer" tone="backdrop">
      <ParticleField />
      <Section id="contact" title="Contact">
        <div>
          <p className={styles.text}>{site.contactText}</p>
          <ul className={styles.links}>
            {site.contact.map(({ label, value, href, logo }) => (
              <Card as="li" key={label}>
                <a href={href} className={styles.link}>
                  {logo ? (
                    <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {logo.map(({ color, path }) => (
                        <path key={path} d={path} style={{ fill: color }} />
                      ))}
                    </svg>
                  ) : (
                    <Mail className={styles.icon} aria-hidden="true" />
                  )}
                  <span className={styles.details}>
                    <span className={styles.label}>{label} </span>
                    <span className={styles.value}>{value}</span>
                  </span>
                  <ArrowUpRight className={styles.arrow} aria-hidden="true" />
                </a>
              </Card>
            ))}
          </ul>
        </div>
      </Section>
      <p className={styles.copyright}>© {new Date().getFullYear()} {site.name}</p>
    </Band>
  );
}
