import type { SiteContent } from '../types';

export const site: SiteContent = {
  name: 'Russell Cape',
  headline: 'Hey, I’m Russell. I build web apps with Django and React.',
  intro:
    'I’m a software developer in Montreal. I mostly write Python and TypeScript, and I’m learning C# on the job.',
  about: [
    'I’m a software developer at Fleetlane, part of TSD Mobility Solutions. I’ve been working in web development since 2020, when I interned at the Montreal startup iagree AI after completing the Lighthouse Labs web development bootcamp.',
    'Before that I studied mechanical engineering at Concordia, and founded a door-to-door barbecue cleaning service that I ran for three seasons, looking after clients, finances and a small team.',
    'I’ve also mentored an introductory HTML and CSS course at Lighthouse Labs. Away from the keyboard I’m a certified rescue diver, and I sail, ski and rock climb.',
  ],
  experience: [
    {
      company: 'Fleetlane (TSD Mobility Solutions)',
      role: 'Software Developer',
      dates: 'January 2024 to present',
      detail: 'Cloud software that car dealerships use to manage their loaner fleets, from e-signed agreements and vehicle planning to fuel tracking and payments. TSD acquired Fleetlane in 2025. I work across the stack with Django, SQL, React and TypeScript.',
      highlights: [
        'Led the build of an analytics dashboard covering fleet utilization and costs, and wrote SQL queries behind it.',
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
      detail: 'An online event platform where speakers and attendees chat live alongside prerecorded sessions. I handled API integrations with tools like Mux and Typeform, built a permission system for administrators, and managed the CRM.',
    },
    {
      company: 'iagree AI',
      role: 'Full Stack Web Development Intern',
      dates: 'September to December 2020',
      detail: 'A startup whose browser extension uses AI to summarise the key points of terms and conditions before you sign up.',
    },
  ],
  skills: [
    { name: 'Python', tools: ['Django', 'Django REST Framework'] },
    { name: 'TypeScript and JavaScript', tools: ['React', 'Next.js', 'Node.js'] },
    { name: 'Data and deployment', tools: ['SQL', 'PostgreSQL', 'Mixpanel', 'Docker', 'AWS'] },
    { name: 'C#', tools: ['.NET'], note: 'Learning on the job' },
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
    { label: 'Email', href: 'mailto:russellcape98@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/russellcape' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/russell-cape-643526124' },
  ],
};
