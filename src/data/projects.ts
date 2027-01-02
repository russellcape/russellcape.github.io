import bbqCleaning from '../assets/bbq-cleaning.webp';
import pulse from '../assets/pulse.webp';
import relay from '../assets/relay.webp';
import unlatch from '../assets/unlatch.webp';
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'bbq-cleaning',
    title: 'BBQ Cleaning Service',
    summary:
      'A booking website for a barbecue cleaning service. Customers send photos and pick an open time, and the owner manages requests from a private admin page.',
    languages: ['TypeScript'],
    tools: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle', 'Docker'],
    preview: {
      kind: 'photo',
      src: bbqCleaning,
      alt: 'BBQ Cleaning Service home page, with buttons to request a cleaning or call',
    },
    repo: 'https://github.com/russellcape/bbq-cleaning',
  },
  {
    id: 'pulse',
    title: 'Pulse',
    summary:
      'A monitoring app that checks websites and APIs every few minutes, records response times and uptime, and sends an email when one goes down or recovers.',
    languages: ['Python', 'TypeScript'],
    tools: ['Django', 'Django REST Framework', 'Celery', 'React', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    preview: {
      kind: 'photo',
      src: pulse,
      alt: 'Pulse overview page, with uptime statistics, a response time chart and a list of monitors',
    },
    repo: 'https://github.com/russellcape/pulse',
    demo: 'https://russellcape.github.io/pulse/',
  },
  {
    id: 'relay',
    title: 'Relay',
    summary:
      'A REST API client that runs on your own computer, for building, sending and saving HTTP requests. Includes collections, environments, request history and cURL import.',
    languages: ['TypeScript', 'C#'],
    tools: ['React', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    preview: {
      kind: 'photo',
      src: relay,
      alt: 'Relay showing a saved request, its query parameters and the JSON response',
    },
    repo: 'https://github.com/russellcape/relay',
  },
  {
    id: 'unlatch',
    title: 'Unlatch',
    summary:
      'A mobile-first app for keeping track of vehicle maintenance, with instructions, parts lists and repair logs for each vehicle. Built with Slav Lalev and Lucas Betancourt.',
    languages: ['JavaScript'],
    tools: ['React', 'Bootstrap', 'Node.js', 'Express', 'PostgreSQL'],
    preview: {
      kind: 'phone',
      src: unlatch,
      alt: 'Unlatch on a phone, showing a Dodge Caliber and a menu of repair projects',
    },
    repo: 'https://github.com/russellcape/unlatch',
  },
];
