import { Band, ButtonLink, Section } from '../../components';
import { site } from '../../data/site';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Band as="footer" tone="blue">
      <Section id="contact" title="Contact">
        <p className={styles.text}>{site.contactText}</p>
        <ul className={styles.links}>
          {site.contact.map(({ label, href }) => (
            <li key={label}>
              <ButtonLink href={href} variant="secondary">{label}</ButtonLink>
            </li>
          ))}
        </ul>
      </Section>
      <p className={styles.copyright}>© {new Date().getFullYear()} {site.name}</p>
    </Band>
  );
}
