import {
  BookOpen,
  Brush,
  CircleCheck,
  CircuitBoard,
  ClipboardList,
  CodeXml,
  Container,
  FileCode,
  FolderGit2,
  Gauge,
  Gem,
  GitBranch,
  Globe,
  LayoutTemplate,
  Paintbrush,
  Palette,
  Server,
  ShieldCheck,
  ShipWheel,
  TestTube,
  TrainTrack,
  Video,
  Workflow,
  Zap,
} from 'lucide-react';
import type { Tool } from '../types';

/** Tools that aren't already listed under Skills. */
export const tools: Tool[] = [
  // Languages and frameworks
  { name: 'Ruby', icon: Gem },
  { name: 'Ruby on Rails', icon: TrainTrack },
  { name: 'C++', icon: FileCode },
  { name: 'Express', icon: Server },
  { name: 'REST APIs', icon: Globe },
  // Front end
  { name: 'HTML', icon: CodeXml },
  { name: 'CSS', icon: Palette },
  { name: 'Sass', icon: Brush },
  { name: 'styled-components', icon: Paintbrush },
  { name: 'Bootstrap', icon: LayoutTemplate },
  { name: 'Vite', icon: Zap },
  { name: 'Storybook', icon: BookOpen },
  // Testing
  { name: 'Jest', icon: TestTube },
  { name: 'Cypress', icon: ShieldCheck },
  { name: 'JMeter', icon: Gauge },
  // Version control and deployment
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: FolderGit2 },
  { name: 'GitHub Actions', icon: Workflow },
  { name: 'Travis CI', icon: CircleCheck },
  { name: 'Kubernetes', icon: ShipWheel },
  { name: 'Docker Swarm', icon: Container },
  // Integrations and hardware
  { name: 'Mux', icon: Video },
  { name: 'Typeform', icon: ClipboardList },
  { name: 'Arduino', icon: CircuitBoard },
];
