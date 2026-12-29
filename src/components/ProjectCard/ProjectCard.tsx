import type { Project, ProjectPreview } from '../../types';
import { TextLink } from '../TextLink/TextLink';
import styles from './ProjectCard.module.css';

function Preview({ preview, title }: { preview: ProjectPreview; title: string }) {
  if (preview.kind === 'routes') {
    return (
      <ul className={`${styles.preview} ${styles.routes}`} aria-label={`Some of the API routes in ${title}`}>
        {preview.routes.map((route) => (
          <li key={route}>{route}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className={`${styles.preview} ${styles[preview.kind]}`}>
      <img src={preview.src} alt={preview.alt} loading="lazy" />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { title, summary, language, tools, preview, repo, demo } = project;

  return (
    <article>
      <Preview preview={preview} title={title} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.summary}>{summary}</p>
      <p className={styles.tech}>{[language, ...tools].join(', ')}</p>
      <div className={styles.links}>
        {repo && <TextLink href={repo} aria-label={`Source code for ${title}`}>Source code</TextLink>}
        {demo && <TextLink href={demo} aria-label={`Live site for ${title}`}>Live site</TextLink>}
      </div>
    </article>
  );
}
