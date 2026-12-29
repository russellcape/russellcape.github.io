import { useEffect } from 'react';
import { Band, Columns, DetailList, Section, Timeline } from './components';
import { site } from './data/site';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { Header } from './sections/Header/Header';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';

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
              <DetailList items={site.skills} />
            </Section>
          </Columns>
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
