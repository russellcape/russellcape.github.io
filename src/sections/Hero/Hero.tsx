import photoLarge from '../../assets/arduino-large.webp';
import photoSmall from '../../assets/arduino-small.webp';
import { Band, ButtonLink } from '../../components';
import { site } from '../../data/site';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <Band tone="blue" spacing="none">
      <div className={styles.hero}>
        <div>
          <h1 className={styles.headline}>{site.headline}</h1>
          <p className={styles.intro}>{site.intro}</p>
          <ButtonLink href="#projects">See my projects</ButtonLink>
        </div>
        <img
          className={styles.photo}
          src={photoLarge}
          srcSet={`${photoSmall} 800w, ${photoLarge} 1400w`}
          sizes="(min-width: 1024px) 480px, 100vw"
          alt="A memory game I built: an Arduino wired to a breadboard with blue, red, green and yellow buttons"
        />
      </div>
    </Band>
  );
}
