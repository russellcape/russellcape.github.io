import { ArrowLeft } from 'lucide-react';
import { Band, ButtonLink, ParticleField, TagList } from '../../components';
import type { Project } from '../../types';
import styles from './ProjectIntro.module.css';

/** The top of a project's page. */
export function ProjectIntro({ project }: { project: Project }) {
  const { title, summary, languages, tools, preview, repo, demo } = project;

  return (
    <Band tone="backdrop" spacing="none">
      <ParticleField />
      <div className={styles.intro}>
        <div>
          <a href="/#projects" className={styles.back}>
            <ArrowLeft className={styles.arrow} aria-hidden="true" />
            All projects
          </a>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.summary}>{summary}</p>
          <TagList tags={[...languages, ...tools]} />
          <div className={styles.actions}>
            {demo && <ButtonLink href={demo}>Live site</ButtonLink>}
            {repo && <ButtonLink href={repo} variant={demo ? 'outline' : 'primary'}>Source code</ButtonLink>}
          </div>
        </div>
        {preview.kind !== 'routes' && (
          <img src={preview.src} alt={preview.alt} className={`${styles.image} ${styles[preview.kind]}`} />
        )}
      </div>
    </Band>
  );
}
