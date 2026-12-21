import type { Meta, StoryObj } from '@storybook/react-vite';
import { CaseStudyCard } from './CaseStudyCard';
const meta: Meta<typeof CaseStudyCard> = { title: 'Cards/CaseStudyCard', component: CaseStudyCard, args: {
  client: 'Leading private bank', title: 'Accelerated HR case resolution by 25% with a unified, AI-powered portal', tags: ['ServiceNow HRSD', 'Now Assist', 'BFSI'], storyHref: '#',
  impacts: [
    { heading: 'What', body: <p>Replaced a fragmented, multi-system HRMS with a single Employee Center Portal on ServiceNow HRSD and Now Assist.</p> },
    { heading: 'How', body: <p>The portal centralized HR services, from benefits and leave to life events, into one searchable hub.</p> },
    { heading: 'Why', body: <p>HR teams were buried in routine queries across disconnected systems.</p> },
  ],
} };
export default meta;
export const Default: StoryObj<typeof CaseStudyCard> = {};
export const KeyImpacts: StoryObj<typeof CaseStudyCard> = { args: { defaultExpanded: true } };
export const CountTwo: StoryObj<typeof CaseStudyCard> = { args: { count: 2 } };
export const CountThree: StoryObj<typeof CaseStudyCard> = { args: { count: 3 } };
