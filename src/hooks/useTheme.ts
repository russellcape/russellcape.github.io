import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

/** Reads the theme set in index.html, and saves it when it's toggled. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return { theme, toggleTheme };
}
