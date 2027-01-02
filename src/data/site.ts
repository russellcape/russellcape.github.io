import {
  Blocks,
  CodeXml,
  Compass,
  Container,
  Languages,
  Layers,
  MapPin,
  PanelsTopLeft,
  Server,
  TestTube,
  Waves,
} from 'lucide-react';
import type { SiteContent } from '../types';
import { githubLogo, linkedinLogo } from './contactLogos';

export const site: SiteContent = {
  name: 'Russell Cape',
  headline: { lines: ['Hi, I’m Russell.', 'Full-Stack Developer'], highlight: 'with a Product Mindset.' },
  tagline: '6+ years in web development',
  subheading: 'Transforming complex problems into elegant solutions.',
  intro:
    'I’m a Montreal-based software developer combining thoughtful engineering with a product-driven approach to build intuitive, scalable, and maintainable applications that deliver real value.',
  about: [
    "I'm a full-stack developer with an interest in software engineering, product development and business. I enjoy working across the stack, understanding the bigger picture behind the software I build and the problems it solves for the people using it.",
    "At Fleetlane, now part of TSD Mobility Solutions, I've worked on new features, integrations and internal tools, collaborating with customer support and sales to better understand the needs of our users. One of my favourite projects has been our analytics dashboard, where I developed interactive charts and date range controls and wrote the underlying SQL queries for fleet utilization, revenue and rental agreement metrics. I also enjoy building internal tools and seeing firsthand how they improve the day-to-day work of my colleagues.",
    "My background is a mix of commerce, engineering studies, entrepreneurship and software development. Before becoming a developer, I founded and operated a barbecue cleaning business for several seasons, managing a small team and serving 80–100 recurring clients each summer. I completed my web development training at Lighthouse Labs, where I later returned as a mentor for an introductory HTML and CSS course.",
  ],
  facts: [
    { label: 'Based in', value: 'Montreal, Canada', icon: MapPin },
    { label: 'Professional interests', value: 'Software engineering and product strategy', icon: Compass },
    { label: 'Speaks', value: 'English and French', icon: Languages },
    { label: 'Main stack', value: 'Django, React and TypeScript', icon: Layers },
    { label: 'Off the clock', value: 'Rescue diver, sailor, skier and rock climber', icon: Waves },
  ],
  experience: [
    {
      company: 'Fleetlane (TSD Mobility Solutions)',
      role: 'Software Developer',
      dates: 'January 2024 to present',
      detail: 'Cloud software that car dealerships use to manage their loaner fleets, from e-signed agreements and vehicle planning to fuel tracking and payments. TSD acquired Fleetlane in 2025. I work across the stack with Django, SQL, React and TypeScript.',
      highlights: [
        'Led the build of an analytics dashboard covering fleet utilization and revenue, and wrote SQL queries behind it.',
        'Worked on core parts of the product: loaner agreements, e-signatures, payments, the fleet planner and admin settings.',
        'Set up user analytics and the related dashboards in Mixpanel.',
        'Helped implement vehicle tracking with telematics devices, and worked on the telematics dashboard and geofencing.',
        'Worked on Django admin pages to improve customer support processes.',
        'Helped update the permission systems for user roles and plan tiers.',
      ],
    },
    {
      company: 'Matchbox Virtual Media',
      role: 'Software Developer',
      dates: 'December 2020 to January 2024',
      detail: 'A virtual conference platform, used by clients such as professional and trade associations. Each event could be set up differently: booths running at the same time, where speakers talked with their visitors in two-way group chats, or scheduled sessions that everyone watched together. I worked across the stack, and by the end I was the only developer.',
      highlights: [
        'Took over responsibility for the whole system as the sole developer: the front end, the back end and the AWS setup.',
        'Built CSV import automation that helped clients fill the database with their event information during setup.',
        'Replaced the Vimeo integration with Mux for more interactive video, more reliable live events and more useful event analytics.',
        'Worked with other integrations, including Typeform, Twilio and Sendmail.',
        'Built a permission system for administrators, and managed the CRM.',
      ],
    },
    {
      company: 'iagree AI',
      role: 'Full Stack Web Development Intern',
      dates: 'September to December 2020',
      detail: 'A startup whose browser extension uses AI to summarise the key points of terms and conditions before you sign up, and to point out anything questionable. This was my first developer job after bootcamp.',
      highlights: [
        'Built a web scraper that takes the URL of a website and finds its terms and conditions.',
        'Extended it to detect third-party websites and collect their terms and conditions too.',
      ],
    },
  ],
  skills: [
    {
      name: 'Languages',
      icon: CodeXml,
      tools: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C#', '.NET', 'Ruby', 'C++'],
      // note: 'Learning C# and .NET on the job',
    },
    {
      name: 'Front end',
      icon: PanelsTopLeft,
      tools: ['React', 'Next.js', 'HTML', 'CSS', 'Sass', 'styled-components', 'Bootstrap', 'Vite'],
    },
    {
      name: 'Back end',
      icon: Server,
      tools: ['Django', 'Django REST Framework', 'Node.js', 'Express', 'Ruby on Rails', 'REST APIs', 'PostgreSQL'],
    },
    {
      name: 'Deployment',
      icon: Container,
      tools: ['AWS', 'Docker', 'Docker Swarm', 'Kubernetes', 'GitHub Actions', 'Azure DevOps', 'Travis CI'],
    },
    {
      name: 'Testing and workflow',
      icon: TestTube,
      tools: ['Jest', 'Cypress', 'Storybook', 'JMeter', 'Git', 'GitHub', 'GitLab', 'Jira'],
    },
    {
      name: 'Other tools',
      icon: Blocks,
      tools: ['Mixpanel', 'Mux', 'Typeform', 'Arduino', 'Stripe'],
    },
  ],
  education: [
    { name: 'Lighthouse Labs', detail: 'Web development bootcamp, 2019 to 2020' },
    { name: 'Concordia University', detail: 'Science Foundations certificate and first- and second-year mechanical engineering courses, 2017 to 2019' },
    { name: 'Dawson College', detail: 'DEC in Commerce, 2015 to 2017' },
  ],
  certifications: [
    { name: 'AWS Certified Developer – Associate', detail: 'Amazon Web Services, November 2024' },
    { name: 'IBM Cybersecurity Analyst', detail: 'September 2023' },
    { name: 'REST APIs with Django REST Framework', detail: 'Udemy, December 2021' },
    { name: 'Performance testing with JMeter', detail: 'Udemy, March 2021' },
    { name: 'Docker Mastery with Kubernetes and Swarm', detail: 'Udemy, January 2021' },
  ],
  contactText: 'Want to work together, or have a question? My inbox is open.',
  contact: [
    { label: 'Email', value: 'russellcape98@gmail.com', href: 'mailto:russellcape98@gmail.com' },
    { label: 'GitHub', value: 'russellcape', href: 'https://github.com/russellcape', logo: githubLogo },
    { label: 'LinkedIn', value: 'Russell Cape', href: 'https://www.linkedin.com/in/russell-cape-643526124', logo: linkedinLogo },
  ],
};
