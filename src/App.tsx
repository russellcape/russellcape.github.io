import { useEffect } from 'react';
import { Band, Columns, DetailList, Section, SkillGrid, Timeline } from './components';
import { site } from './data/site';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { Header } from './sections/Header/Header';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';
import { Tools } from './sections/Tools/Tools';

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
      <Hero />
      <main id="main">
        <Band>
          <Projects />
        </Band>
        <Band tone="tint">
          <Columns>
            <About />
            <Section id="skills" title="Skills">
              <SkillGrid skills={site.skills} />
            </Section>
          </Columns>
        </Band>
        <Band tone="tint" flushTop>
          <Tools />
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
      <Contact />
    </>
  );
}
