import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Press L in development to label the components on the page.
if (import.meta.env.DEV) {
  import('./dev/labelComponents');
}
