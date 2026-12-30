import { Band, ThemeToggle } from '../../components';
import { site } from '../../data/site';
import styles from './Header.module.css';

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  return (
    <Band as="header" tone="backdrop" spacing="none">
      <div className={styles.bar}>
        <span className={styles.name}>{site.name}</span>
        <div className={styles.controls}>
          <nav aria-label="Main" className={styles.nav}>
            {links.map(({ label, href }) => (
              <a key={href} href={href} className={styles.link}>{label}</a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </Band>
  );
}
