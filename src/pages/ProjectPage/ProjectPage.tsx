import { Band, Card, ScreenshotList, Section, TextLink } from '../../components';
import { projects } from '../../data/projects';
import { projectPath } from '../../projectPath';
import { ProjectIntro } from '../../sections/ProjectIntro/ProjectIntro';
import type { Project } from '../../types';
import styles from './ProjectPage.module.css';

export function ProjectPage({ project }: { project: Project }) {
  const { overview, features, decisions, screenshots } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main">
      <ProjectIntro project={project} />
      <Band>
        <div className={styles.columns}>
          <Section id="overview" title="Overview">
            <div className={styles.overview}>
              {overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>
          <Section id="features" title="Features">
            <ul className={styles.features}>
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </Section>
        </div>
      </Band>
      <Band tone="tint">
        <Section id="how-it-works" title="How it works">
          <ul className={styles.decisions}>
            {decisions.map(({ name, detail }) => (
              <Card as="li" key={name}>
                <div className={styles.decision}>
                  <h3 className={styles.name}>{name}</h3>
                  <p className={styles.detail}>{detail}</p>
                </div>
              </Card>
            ))}
          </ul>
        </Section>
      </Band>
      <Band>
        <Section id="screenshots" title="Screenshots">
          <ScreenshotList screenshots={screenshots} />
        </Section>
        <nav aria-label="More projects" className={styles.more}>
          <TextLink href="/#projects">All projects</TextLink>
          <TextLink href={projectPath(next.id)}>Next: {next.title}</TextLink>
        </nav>
      </Band>
    </main>
  );
}
