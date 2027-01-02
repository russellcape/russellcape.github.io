import type { LucideIcon } from 'lucide-react';

export interface Detail {
  name: string;
  detail: string;
}

/** The colours of the LEDs on the Arduino memory game. */
export type Led = 'blue' | 'red' | 'green' | 'yellow';

/** A group of related skills. */
export interface Skill {
  name: string;
  icon: LucideIcon;
  tools: string[];
  /** Shown as a highlighted badge. */
  note?: string;
}

/** A quick fact shown beside the about text. */
export interface Fact {
  label: string;
  value: string;
  icon: LucideIcon;
}

/** One colour of a logo, as SVG path data on a 24 by 24 grid. */
export interface LogoShape {
  color: string;
  path: string;
}

/** A brand logo that orbits the photo in the hero. */
export interface TechIcon {
  name: string;
  shapes: LogoShape[];
}

export interface Job {
  company: string;
  role: string;
  dates: string;
  detail?: string;
  /** What you worked on, shown as a bulleted list. */
  highlights?: string[];
}

export type ProjectPreview =
  | { kind: 'photo'; src: string; alt: string }
  | { kind: 'phone'; src: string; alt: string }
  | { kind: 'routes'; routes: string[] };

export interface Screenshot {
  src: string;
  /** The size of the image file, so the page doesn't jump while it loads. */
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  /** Every main language in the project. Each one is an option in the projects filter. */
  languages: string[];
  tools: string[];
  preview: ProjectPreview;
  repo?: string;
  demo?: string;
  /** Everything below is only shown on the project's own page. */
  overview: string[];
  features: string[];
  /** How the interesting parts work, and why. */
  decisions: Detail[];
  screenshots: Screenshot[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  /** Links without a logo show an envelope. */
  logo?: LogoShape[];
}

export interface SiteContent {
  name: string;
  /** Each line starts on its own row. The highlight comes last, in colour. */
  headline: { lines: string[]; highlight: string };
  /** Short line above the headline. */
  tagline: string;
  /** Short line below the headline. */
  subheading: string;
  intro: string;
  about: string[];
  facts: Fact[];
  experience: Job[];
  skills: Skill[];
  education: Detail[];
  certifications: Detail[];
  contactText: string;
  contact: ContactLink[];
}
