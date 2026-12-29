export interface Detail {
  name: string;
  detail: string;
  /** Shows the detail as a highlighted badge. */
  highlight?: boolean;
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
  experience: Job[];
  skills: Detail[];
  education: Detail[];
  certifications: Detail[];
  contactText: string;
  contact: { label: string; href: string }[];
}
