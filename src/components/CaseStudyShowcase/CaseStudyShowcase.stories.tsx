import type { Meta, StoryObj } from '@storybook/react-vite';
import { CaseStudyShowcase } from './CaseStudyShowcase';
const study = (title: string) => ({ client: 'Leading private bank', title, tags: ['ServiceNow HRSD', 'Now Assist', 'BFSI'], storyHref: '#', impacts: [{ heading: 'What', body: 'A single Employee Center Portal.' }, { heading: 'How', body: 'HR services centralized into one searchable hub.' }] });
const meta: Meta<typeof CaseStudyShowcase> = { title: 'Sections/CaseStudyShowcase', component: CaseStudyShowcase, parameters: { layout: 'fullscreen' }, args: { browse: { description: 'Discover stories across industries and technology', links: ['Cloud Transformation', 'Industrial Distribution', 'Insurance', 'Data & Intelligence', 'Product & Platform Innovation'].map((label) => ({ label, href: '#' })), allHref: '#' }, categories: [
  { label: 'ServiceNow', study: study('Accelerated HR case resolution by 25% with a unified, AI-powered portal') },
  { label: 'Salesforce', study: study('Modernization of insurance distribution and underwriting') },
  { label: 'AI-led Engineering', study: study('Discovered new revenue in 8 weeks using rapid experimentation') },
] } };
export default meta;
export const Default: StoryObj<typeof CaseStudyShowcase> = {};
