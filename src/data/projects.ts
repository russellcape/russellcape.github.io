import bbqCleaning from '../assets/bbq-cleaning.webp';
import relay from '../assets/relay.webp';
import unlatch from '../assets/unlatch.webp';
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'bbq-cleaning',
    title: 'BBQ Cleaning Service',
    summary:
      'A booking website for a barbecue cleaning service. Customers send photos and pick an open time, and the owner manages requests from a private admin page.',
    language: 'TypeScript',
    tools: ['React', 'Express', 'PostgreSQL', 'Docker'],
    preview: {
      kind: 'photo',
      src: bbqCleaning,
      alt: 'BBQ Cleaning Service home page, with buttons to request a cleaning or call',
    },
    repo: 'https://github.com/russellcape/bbq-cleaning',
  },
  {
    id: 'relay',
    title: 'Relay',
    summary:
      'A REST API client that runs on your own computer, for building, sending and saving HTTP requests. Includes collections, environments, request history and cURL import.',
    language: 'TypeScript',
    tools: ['React', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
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
    language: 'JavaScript',
    tools: ['React', 'Express', 'PostgreSQL'],
    preview: {
      kind: 'phone',
      src: unlatch,
      alt: 'Unlatch on a phone, showing a Dodge Caliber and a menu of repair projects',
    },
    repo: 'https://github.com/russellcape/unlatch',
  },
];
