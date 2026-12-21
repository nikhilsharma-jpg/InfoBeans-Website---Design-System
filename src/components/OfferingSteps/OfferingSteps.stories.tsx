import type { Meta, StoryObj } from '@storybook/react-vite';
import { OfferingSteps } from './OfferingSteps';
const audit = { heading: 'ServiceNow Experience Audit', blocks: [{ label: 'What we did', text: 'Reviewed the existing HRSD portal, dashboard, request flows, and knowledge journeys.' }], outcome: { text: 'We found fragmented entry points, inconsistent interaction patterns, and repeated moments where users depended on people instead of the platform.' } };
const meta: Meta<typeof OfferingSteps> = { title: 'Sections/OfferingSteps', component: OfferingSteps, parameters: { layout: 'fullscreen' }, args: {
  title: <>The <em>Discovery</em> Before the Design</>, step: 1,
  steps: [audit, { ...audit, heading: 'Journey mapping' }, { ...audit, heading: 'Design' }, { ...audit, heading: 'Rollout' }],
} };
export default meta;
export const Default: StoryObj<typeof OfferingSteps> = {};
export const Bullets: StoryObj<typeof OfferingSteps> = { args: { title: <>Transform. Operate. <em>Scale with confidence.</em></>, steps: [
  { heading: 'From cost center to innovation hub.', blocks: [{ label: 'Centers of Excellence', items: ['Establish CoEs across AI, Cloud, Data, Automation, and Digital Engineering.'] }, { label: 'Agile at Scale', items: ['Agile, DevSecOps, and product-centric delivery models across every team.'] }] },
  { heading: 'Operate', blocks: [{ text: 'Second step.' }] },
] } };
export const WithLink: StoryObj<typeof OfferingSteps> = { args: { title: <>Featured <em>Offerings</em></>, step: 1, steps: [{ heading: 'AI-Led Engineering', lead: 'Two decades of product engineering discipline, applied to AI-native development.', blocks: [{ items: ['Legacy modernization and agentic enterprise builds', 'Governance to keep AI output production-ready'] }], link: { href: '#' } }] } };
export const AllSteps: StoryObj<typeof OfferingSteps> = { args: { step: undefined } };
