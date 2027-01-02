import { Band, ThemeToggle } from '../../components';
import { site } from '../../data/site';
import styles from './Header.module.css';

// Contact is at the bottom of every page. The others are only on the home page.
const links = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  return (
    <Band as="header" tone="backdrop" spacing="none">
      <div className={styles.bar}>
        <a href="/" className={styles.name}>{site.name}</a>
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
