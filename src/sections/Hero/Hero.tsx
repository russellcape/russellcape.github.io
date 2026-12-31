import photoLarge from '../../assets/arduino-large.webp';
import photoSmall from '../../assets/arduino-small.webp';
import { Band, ButtonLink, Orbit, ParticleField } from '../../components';
import { site } from '../../data/site';
import { innerIcons, outerIcons } from '../../data/techIcons';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <Band tone="backdrop" spacing="none">
      <ParticleField />
      <div className={styles.hero}>
        <div>
          <p className={styles.tagline}>{site.tagline}</p>
          <h1 className={styles.headline}>
            {/* The spaces keep the lines apart for screen readers. */}
            {site.headline.lines.map((line) => (
              <span key={line} className={styles.line}>{line} </span>
            ))}
            <span className={`${styles.line} ${styles.highlight}`}>{site.headline.highlight}</span>
          </h1>
          <p className={styles.subheading}>{site.subheading}</p>
          <p className={styles.intro}>{site.intro}</p>
          <div className={styles.actions}>
            <ButtonLink href="#projects">See my projects</ButtonLink>
            <ButtonLink href="#contact" variant="outline">Contact me</ButtonLink>
            <ButtonLink href="/Russell_Cape_Resume.pdf" variant="outline" target="_blank" rel="noopener">Résumé (PDF)</ButtonLink>
          </div>
        </div>
        <Orbit inner={innerIcons} outer={outerIcons}>
          <img
            src={photoLarge}
            srcSet={`${photoSmall} 800w, ${photoLarge} 1400w`}
            sizes="300px"
            alt="A memory game I built: an Arduino wired to a breadboard with blue, red, green and yellow buttons"
          />
        </Orbit>
      </div>
    </Band>
  );
}
