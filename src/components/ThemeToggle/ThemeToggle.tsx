import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import styles from './ThemeToggle.module.css';

/** A switch with a highlight that slides between a sun and a moon. It's on in the dark theme. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      className={styles.toggle}
      onClick={toggleTheme}
    >
      <span className={styles.track}>
        <span className={styles.thumb} />
        <Sun className={styles.icon} aria-hidden="true" />
        <Moon className={styles.icon} aria-hidden="true" />
      </span>
    </button>
  );
}
