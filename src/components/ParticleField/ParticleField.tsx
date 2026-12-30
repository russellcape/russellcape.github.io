import { useEffect, useRef } from 'react';
import styles from './ParticleField.module.css';

/** Theme colours from global.css. Blue is repeated so it's the most common. */
const COLORS = ['--led-blue', '--led-blue', '--led-blue', '--led-red', '--led-green', '--led-yellow'];
const AREA_PER_PARTICLE = 20_000;
const MAX_PARTICLES = 80;
const LINK_DISTANCE = 130;
const LINK_COLOR = '--led-blue';
const LINK_ALPHA = 0.28;

interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  radius: number;
  alpha: number;
  color: string;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(MAX_PARTICLES, Math.round((width * height) / AREA_PER_PARTICLE));
  return Array.from({ length: count }, (_, i) => ({
    x: between(0, width),
    y: between(0, height),
    dx: between(-0.15, 0.15),
    dy: between(-0.2, -0.05),
    radius: between(0.8, 2.6),
    alpha: between(0.25, 0.9),
    color: COLORS[i % COLORS.length],
  }));
}

/**
 * Slow points of light, joined by faint lines when they drift close together.
 * Fills the nearest positioned ancestor, and stays still for people who prefer less motion.
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let palette: Record<string, string> = {};

    // A canvas can't use CSS variables, so look their values up whenever the theme changes.
    function readPalette() {
      const theme = getComputedStyle(document.documentElement);
      palette = Object.fromEntries(COLORS.map((name) => [name, theme.getPropertyValue(name).trim()]));
    }

    function draw() {
      context!.clearRect(0, 0, width, height);

      context!.strokeStyle = palette[LINK_COLOR];
      particles.forEach((a, i) => {
        for (const b of particles.slice(i + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;
          context!.globalAlpha = LINK_ALPHA * (1 - distance / LINK_DISTANCE);
          context!.beginPath();
          context!.moveTo(a.x, a.y);
          context!.lineTo(b.x, b.y);
          context!.stroke();
        }
      });

      for (const { x, y, radius, alpha, color } of particles) {
        context!.fillStyle = palette[color];
        // A faint wide dot under a bright small one reads as a glow, and is cheaper than a blur.
        for (const [size, strength] of [[radius * 3.5, 0.15], [radius, 1]]) {
          context!.globalAlpha = alpha * strength;
          context!.beginPath();
          context!.arc(x, y, size, 0, Math.PI * 2);
          context!.fill();
        }
      }
    }

    function animate() {
      for (const particle of particles) {
        particle.x = (particle.x + particle.dx + width) % width;
        particle.y = (particle.y + particle.dy + height) % height;
      }
      draw();
      frame = requestAnimationFrame(animate);
    }

    function resize() {
      const widthChanged = canvas!.clientWidth !== width;
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas!.width = width * scale;
      canvas!.height = height * scale;
      context!.setTransform(scale, 0, 0, scale, 0, 0);
      // Small height changes keep the same particles; only a new width starts over.
      if (widthChanged) particles = createParticles(width, height);
      draw();
    }

    readPalette();
    resize();
    const themeObserver = new MutationObserver(() => {
      readPalette();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme'] });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Only animate while the field is on screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(animate);
    });
    if (!reducedMotion) visibilityObserver.observe(canvas);

    return () => {
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.field} aria-hidden="true" />;
}
