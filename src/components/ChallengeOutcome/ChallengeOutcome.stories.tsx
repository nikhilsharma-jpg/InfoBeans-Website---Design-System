import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChallengeOutcome } from './ChallengeOutcome';
const meta: Meta<typeof ChallengeOutcome> = { title: 'Sections/ChallengeOutcome', component: ChallengeOutcome, parameters: { layout: 'fullscreen' }, args: { items: [
  { title: 'Challenge', body: 'A global enterprise ran IT operations on fragmented, manual processes with no unified ticketing.' },
  { title: 'Why it mattered', body: 'Without visibility into ticket status or SLA adherence, IT teams could not prioritize critical issues.' },
  { title: 'Outcome', body: 'InfoBeans deployed ServiceNow CSM to connect departments, streamline workflows, and deliver a unified view.' },
  { title: 'Impact', body: 'The implementation resulted in increased SLA monitoring, improved ticket tracking, and measurably faster response times.' },
] } };
export default meta;
export const Challenge: StoryObj<typeof ChallengeOutcome> = { args: { step: 1 } };
export const Outcome: StoryObj<typeof ChallengeOutcome> = { args: { step: 3 } };
export const Impact: StoryObj<typeof ChallengeOutcome> = { args: { step: 4 } };
export const AllOpen: StoryObj<typeof ChallengeOutcome> = {};
