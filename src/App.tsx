import { useEffect } from 'react';
import { projects } from './data/projects';
import { HomePage } from './pages/HomePage/HomePage';
import { ProjectPage } from './pages/ProjectPage/ProjectPage';
import { projectPath } from './projectPath';
import { Contact } from './sections/Contact/Contact';
import { Header } from './sections/Header/Header';

// Links between pages load a new page, so the address never changes while the app runs.
const path = window.location.pathname.replace(/\/?$/, '/');
const project = projects.find(({ id }) => projectPath(id) === path);

export function App() {
  // React renders after the browser looks for the #section in the URL, so scroll to it here.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      {project ? <ProjectPage project={project} /> : <HomePage />}
      <Contact />
    </>
  );
}
