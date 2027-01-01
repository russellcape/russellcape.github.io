import bbqCleaning from '../assets/bbq-cleaning.webp';
import memoryGame from '../assets/memory-game.webp';
import relay from '../assets/relay.webp';
import scheduler from '../assets/scheduler.webp';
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
  {
    id: 'watchmate',
    title: 'WatchMate',
    summary:
      'A REST API modelled on IMDb, built to learn Django REST Framework as part of a Udemy course.',
    language: 'Python',
    tools: ['Django'],
    preview: {
      kind: 'routes',
      routes: [
        '/watch/list/',
        '/watch/stream/',
        '/watch/<id>/reviews/',
        '/watch/review/<id>/',
        '/account/register/',
      ],
    },
    repo: 'https://github.com/russellcape/imdb-api-clone',
  },
  {
    id: 'scheduler',
    title: 'Interview Scheduler',
    summary:
      'A single-page app for booking, editing and cancelling interviews, showing the spots left each day. Set up with Jest, Cypress and Storybook.',
    language: 'JavaScript',
    tools: ['React'],
    preview: {
      kind: 'photo',
      src: scheduler,
      alt: 'Interview Scheduler showing Monday’s bookings and the spots left each day',
    },
    repo: 'https://github.com/russellcape/scheduler',
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    summary:
      'An Arduino game where you repeat a growing pattern of LEDs, and each level plays faster than the last. Based on a Creation Crate kit.',
    language: 'C++',
    tools: ['Arduino'],
    preview: {
      kind: 'photo',
      src: memoryGame,
      alt: 'Breadboard with an Arduino, four coloured buttons, LEDs and a buzzer',
    },
    repo: 'https://github.com/russellcape/MemoryGame',
  },
];
