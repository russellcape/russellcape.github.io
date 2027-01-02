import { Band, Columns, DetailList, Section, SkillGrid, Timeline } from '../../components';
import { site } from '../../data/site';
import { About } from '../../sections/About/About';
import { Hero } from '../../sections/Hero/Hero';
import { Projects } from '../../sections/Projects/Projects';

export function HomePage() {
  return (
    <>
      <Hero />
      <main id="main">
        <Band>
          <Projects />
        </Band>
        <Band tone="tint">
          <About />
        </Band>
        <Band tone="tint" flushTop>
          <Section id="skills" title="Skills">
            <SkillGrid skills={site.skills} />
          </Section>
        </Band>
        <Band>
          <Section id="experience" title="Experience">
            <Timeline jobs={site.experience} />
          </Section>
        </Band>
        <Band flushTop>
          <Columns>
            <Section id="education" title="Education">
              <DetailList items={site.education} />
            </Section>
            <Section id="certifications" title="Certifications">
              <DetailList items={site.certifications} />
            </Section>
          </Columns>
        </Band>
      </main>
    </>
  );
}
