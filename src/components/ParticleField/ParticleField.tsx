import { useEffect, useRef } from 'react';
import styles from './ParticleField.module.css';

const COLORS = ['#5b96ff', '#5b96ff', '#5b96ff', '#ff5a6a', '#2ee08a', '#ffcd1f'];
const AREA_PER_PARTICLE = 20_000;
const MAX_PARTICLES = 80;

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

/** Slow points of light behind the page. They stay still for people who prefer less motion. */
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

    function draw() {
      context!.clearRect(0, 0, width, height);
      for (const { x, y, radius, alpha, color } of particles) {
        context!.fillStyle = color;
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
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas!.width = width * scale;
      canvas!.height = height * scale;
      context!.setTransform(scale, 0, 0, scale, 0, 0);
      // Phones change height as their toolbars hide, so only start over when the width changes.
      if (widthChanged) particles = createParticles(width, height);
      draw();
    }

    resize();
    window.addEventListener('resize', resize);
    if (!reducedMotion) frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.field} aria-hidden="true" />;
}
