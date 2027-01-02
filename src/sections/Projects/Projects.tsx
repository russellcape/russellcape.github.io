import { useState } from 'react';
import { Card, FilterChips, ProjectCard, Section } from '../../components';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

const ALL = 'All';
const languages = [ALL, ...new Set(projects.flatMap((project) => project.languages))];

export function Projects() {
  const [language, setLanguage] = useState(ALL);
  const visible = projects.filter((project) => language === ALL || project.languages.includes(language));

  return (
    <Section id="projects" title="Projects">
      <FilterChips
        label="Filter projects by language"
        options={languages}
        selected={language}
        onSelect={setLanguage}
      />
      <ul className={styles.grid}>
        {visible.map((project) => (
          <Card as="li" key={project.id}>
            <ProjectCard project={project} />
          </Card>
        ))}
      </ul>
    </Section>
  );
}
