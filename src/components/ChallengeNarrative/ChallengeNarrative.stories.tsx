import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChallengeNarrative } from './ChallengeNarrative';
const meta: Meta<typeof ChallengeNarrative> = { title: 'CaseStudy/ChallengeNarrative', component: ChallengeNarrative, args: { scrollStages: false, parts: [{ title: 'Challenge', text: 'A global enterprise ran IT operations on fragmented, manual processes with no unified ticketing.' }, { title: 'Why it mattered', text: 'Without visibility into ticket status or SLA performance, teams could not prioritise.' }, { title: 'Outcome', text: 'InfoBeans deployed ServiceNow CSM to connect teams.' }, { title: 'Impact', text: 'The implementation resulted in increased SLA adherence.' }] }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Challenge: StoryObj<typeof ChallengeNarrative> = {};
export const Impact: StoryObj<typeof ChallengeNarrative> = { args: { defaultFocus: 3 } };
export const WhyItMattered: StoryObj<typeof ChallengeNarrative> = { args: { defaultFocus: 1 } };
export const Outcome: StoryObj<typeof ChallengeNarrative> = { args: { defaultFocus: 2 } };
export const Scroll: StoryObj<typeof ChallengeNarrative> = { args: { scrollStages: true } };
