import { projectPath } from '../../projectPath';
import type { Project, ProjectPreview } from '../../types';
import { TagList } from '../TagList/TagList';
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
  const { id, title, summary, languages, tools, preview, repo, demo } = project;

  return (
    <article className={styles.project}>
      <Preview preview={preview} title={title} />
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        <TagList tags={[...languages, ...tools]} />
        <div className={styles.links}>
          <span className={styles.details}>
            <TextLink href={projectPath(id)} aria-label={`Details about ${title}`}>Details</TextLink>
          </span>
          {repo && <TextLink href={repo} aria-label={`Source code for ${title}`}>Source code</TextLink>}
          {demo && <TextLink href={demo} aria-label={`Live site for ${title}`}>Live site</TextLink>}
        </div>
      </div>
    </article>
  );
}
