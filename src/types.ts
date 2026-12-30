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

export interface Project {
  id: string;
  title: string;
  summary: string;
  language: string;
  tools: string[];
  preview: ProjectPreview;
  repo?: string;
  demo?: string;
}

export interface SiteContent {
  name: string;
  headline: string;
  intro: string;
  about: string[];
  facts: Fact[];
  experience: Job[];
  skills: Skill[];
  education: Detail[];
  certifications: Detail[];
  contactText: string;
  contact: { label: string; href: string }[];
}
