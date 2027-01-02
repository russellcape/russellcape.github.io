import bbqAdmin from '../assets/bbq-cleaning-admin.webp';
import bbqCalendar from '../assets/bbq-cleaning-calendar.webp';
import bbqContact from '../assets/bbq-cleaning-contact.webp';
import bbqRequest from '../assets/bbq-cleaning-request.webp';
import bbqServices from '../assets/bbq-cleaning-services.webp';
import bbqVisitors from '../assets/bbq-cleaning-visitors.webp';
import bbqCleaning from '../assets/bbq-cleaning.webp';
import pulseIncidents from '../assets/pulse-incidents.webp';
import pulseMonitor from '../assets/pulse-monitor.webp';
import pulseMonitors from '../assets/pulse-monitors.webp';
import pulseNewMonitor from '../assets/pulse-new-monitor.webp';
import pulseOutage from '../assets/pulse-outage.webp';
import pulse from '../assets/pulse.webp';
import relayAuth from '../assets/relay-auth.webp';
import relayCurl from '../assets/relay-curl.webp';
import relayDark from '../assets/relay-dark.webp';
import relayEnvironment from '../assets/relay-environment.webp';
import relay from '../assets/relay.webp';
import unlatchGarage from '../assets/unlatch-garage.webp';
import unlatchProject from '../assets/unlatch-project.webp';
import unlatchRepairLogs from '../assets/unlatch-repair-logs.webp';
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
    overview: [
      'Customers describe their barbecue, add photos and pick an arrival window. The owner reviews each request on a private admin page, and both sides are kept up to date by email.',
      'The site and its emails are available in English and Quebec French.',
    ],
    features: [
      'Four services to choose from, with up to 5 photos per request',
      'A calendar that only shows two-hour arrival windows that are really open',
      'Emails when a request is received, confirmed, declined, cancelled or changed',
      'An admin page to confirm, decline or cancel bookings, adjust the length of a job and block days off',
      'A searchable contact list, with each customer’s address on a map, their requests and their photos',
      'Visitor statistics, including how many people go on to send a request',
    ],
    decisions: [
      {
        name: 'No double bookings',
        detail:
          'A booking holds its arrival window right away, even before the owner confirms it. A PostgreSQL exclusion constraint refuses overlapping windows, so two customers who pick the same one at the same moment can’t both get it.',
      },
      {
        name: 'Days that work',
        detail:
          'The server goes through each day’s jobs in order, with their estimated lengths and 30 minutes of travel in between. It only offers a window if the owner can reach every customer on time and finish by closing.',
      },
      {
        name: 'Emails that aren’t lost',
        detail:
          'Each email is saved in the same database transaction as the change it describes, then sent in the background. Failed emails are tried again for about a day.',
      },
      {
        name: 'Private by design',
        detail:
          'Photos are re-encoded to remove hidden details such as GPS location, and only the signed-in owner can open them. A customer’s address goes to Google Maps only when the owner opens that contact. Visits are counted without cookies, IP addresses or outside services.',
      },
    ],
    screenshots: [
      {
        src: bbqServices,
        width: 1280,
        height: 1044,
        alt: 'Grid of what a cleaning covers, such as grates, burners and heat plates, and other services',
        caption: 'What a cleaning covers',
      },
      {
        src: bbqRequest,
        width: 1280,
        height: 840,
        alt: 'Request form with the customer’s details, service, barbecue size and condition filled in',
        caption: 'Requesting a cleaning',
      },
      {
        src: bbqCalendar,
        width: 1280,
        height: 840,
        alt: 'Calendar for January and February in French, with two arrival windows for the chosen day',
        caption: 'Choosing an arrival window, in French',
      },
      {
        src: bbqAdmin,
        width: 1280,
        height: 1036,
        alt: 'Admin page with a customer’s request, two photos, and buttons to confirm or decline',
        caption: 'Reviewing a request, with sample data',
      },
      {
        src: bbqContact,
        width: 1280,
        height: 1240,
        alt: 'Contact page with a customer’s details, their address on a map, and their request with two photos',
        caption: 'A contact and their address on a map, with sample data',
      },
      {
        src: bbqVisitors,
        width: 1280,
        height: 1000,
        alt: 'Visitors page, with visits per day, how far visitors get and where they come from',
        caption: 'Visitor statistics, with sample data',
      },
    ],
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
    overview: [
      'Pulse checks websites and APIs on a schedule, records how fast they respond, and sends an email when one goes down and when it recovers.',
      'The demo runs entirely in the browser with sample data, so there’s no account to create. The full application does real monitoring and starts with one Docker Compose command.',
    ],
    features: [
      'Checks every 1, 5, 10 or 15 minutes, with a timeout and a limit for slow responses on each monitor',
      'Incidents that open and resolve by themselves, with their cause and duration',
      'Email alerts for each outage and recovery, retried if the mail server has problems',
      'Uptime and response times over 24 hours to 90 days',
      'Accounts that only have access to their own monitors',
    ],
    decisions: [
      {
        name: 'No duplicate checks',
        detail:
          'Several workers can run at once. Each due check is claimed in one database transaction, and a repeated task can’t count its result twice.',
      },
      {
        name: 'No false alarms',
        detail:
          'It takes several failed checks in a row to open an incident. Time without checks, such as during a pause, counts as unknown instead of as uptime or downtime.',
      },
      {
        name: 'No access to private networks',
        detail:
          'Users choose which addresses the server contacts, so it must not be tricked into reaching internal services. Pulse checks the address of every connection, including after redirects, and connects to exactly the address it checked.',
      },
      {
        name: 'Tested from end to end',
        detail:
          'Tests follow monitors through whole outages, try to get around the network protection and check the permissions of every API endpoint. GitHub Actions also starts the full stack from scratch and waits for a new monitor to be checked.',
      },
    ],
    screenshots: [
      {
        src: pulseMonitors,
        width: 1280,
        height: 931,
        alt: 'List of seven monitors, with their address, check interval and status',
        caption: 'All monitors and their status',
      },
      {
        src: pulseNewMonitor,
        width: 1280,
        height: 966,
        alt: 'Form for a new monitor, with its address, check interval, failed checks before down and timeout',
        caption: 'Adding a monitor',
      },
      {
        src: pulseMonitor,
        width: 1280,
        height: 1254,
        alt: 'A monitor’s page, with its uptime, response time chart, uptime history and recent incidents',
        caption: 'One monitor over 7 days',
      },
      {
        src: pulseOutage,
        width: 1280,
        height: 1257,
        alt: 'A monitor that is down, with failed checks at the end of its uptime history and an ongoing incident',
        caption: 'A monitor during an outage',
      },
      {
        src: pulseIncidents,
        width: 1280,
        height: 890,
        alt: 'Incidents page, listing outages with their cause and duration',
        caption: 'Every outage, with its cause and duration',
      },
    ],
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
    overview: [
      'Relay is for building, sending and saving HTTP requests. A React app talks to an ASP.NET Core API, which sends each request and stores the saved ones in PostgreSQL.',
      'It only runs locally, on purpose. Relay can reach any address you enter, including ones on your own network. That’s useful for testing a local API, but on a public server it would let strangers reach private systems.',
    ],
    features: [
      'Query parameters, headers, JSON or text bodies, and bearer token, basic or API key auth',
      'Several requests open in tabs, each with its own unsaved changes and response',
      'Collections to save, move and duplicate requests, and to export or import them as files',
      'Environments, to reuse values by writing {{baseUrl}} in any part of a request',
      'A history of the last 50 requests, and cURL import and export',
      'Light and dark themes, resizable panels and keyboard shortcuts',
    ],
    decisions: [
      {
        name: 'Requests go through the API',
        detail:
          'A browser blocks calls to sites that don’t allow them, and hides some response headers. Sending requests from the server avoids both.',
      },
      {
        name: 'Secrets stay out of history',
        detail:
          'Auth tokens, passwords and sensitive-looking headers are removed from history and exports. A reference such as {{token}} is kept, so the request can still be sent again.',
      },
      {
        name: 'Careful redirects',
        detail:
          '.NET drops the Authorization header on every redirect, but passes other secret headers on to different sites. Relay follows redirects itself, and removes credentials when one leaves the site.',
      },
      {
        name: 'Failures are explained',
        detail:
          'A timeout, an unknown host and a refused connection each have their own message. Responses are limited to 30 seconds and 10 MB.',
      },
    ],
    screenshots: [
      {
        src: relayDark,
        width: 1280,
        height: 800,
        alt: 'Relay in its dark theme, with a POST request, its JSON body and a 201 Created response',
        caption: 'Creating a user, in the dark theme',
      },
      {
        src: relayAuth,
        width: 1280,
        height: 800,
        alt: 'A request with a bearer token taken from a variable, and the headers of its response',
        caption: 'Bearer token auth and response headers',
      },
      {
        src: relayEnvironment,
        width: 1280,
        height: 800,
        alt: 'Dialog to edit the Local environment, with three variables',
        caption: 'Editing an environment',
      },
      {
        src: relayCurl,
        width: 1280,
        height: 800,
        alt: 'Dialog with a pasted curl command, and the request Relay read from it',
        caption: 'Importing a cURL command',
      },
    ],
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
    overview: [
      'Unlatch keeps a vehicle’s repair instructions and maintenance history in one place. You pick a vehicle from your garage, choose a repair, and follow along with a video while you work.',
      'I built it with Slav Lalev and Lucas Betancourt in January 2020. It’s designed for a phone, since that’s what you’d have with you beside the car.',
    ],
    features: [
      'A garage with all of your vehicles',
      'A video, step-by-step instructions and a difficulty rating for each repair',
      'The parts you need, with their prices and part numbers',
      'Repair logs with a description, mileage, date and cost, which you can add and delete',
    ],
    decisions: [
      {
        name: 'A relational data model',
        detail:
          'Vehicles belong to users, and repair projects belong to vehicles. Parts, instructions, videos and repair logs each have their own PostgreSQL table, linked to their project.',
      },
      {
        name: 'A separate front end and API',
        detail:
          'The React app uses React Router for its pages and gets its data from an Express REST API. A project’s parts, instructions, video and logs are loaded at the same time.',
      },
      {
        name: 'Hashed passwords',
        detail:
          'Passwords are hashed with bcrypt before they’re stored.',
      },
    ],
    screenshots: [
      {
        src: unlatchGarage,
        width: 374,
        height: 811,
        alt: 'Garage page with a menu of three vehicles',
        caption: 'Choosing a vehicle',
      },
      {
        src: unlatchProject,
        width: 375,
        height: 811,
        alt: 'Repair page for front brake pads, with a video, the part needed and instructions',
        caption: 'Following a repair',
      },
      {
        src: unlatchRepairLogs,
        width: 375,
        height: 813,
        alt: 'Two repair logs with their mileage, cost and date, and a button to add another',
        caption: 'Keeping a repair log',
      },
    ],
  },
];
