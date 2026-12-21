import type { Meta, StoryObj } from '@storybook/react-vite';
import { CaseStudyTeaserCard } from './CaseStudyTeaserCard';
const meta: Meta<typeof CaseStudyTeaserCard> = { title: 'Cards/CaseStudyTeaserCard', component: CaseStudyTeaserCard, args: { title: 'Cut production issue resolution time by 30% with Claude Code for a high-volume loyalty platform', storyHref: '#', quote: 'Claude has become an integral part of our loyalty platform workflow. From designing complex data engineering solutions to reviewing code, InfoBeans has consistently exceeded our expectations on this engagement.', author: 'Mirko Gojkovic, CTO, Velocity Logic Group' },
  decorators: [(Story) => <div style={{ background: 'var(--color-gray-darker)', padding: 24 }}><Story /></div>] };
export default meta;
export const Default: StoryObj<typeof CaseStudyTeaserCard> = {};
export const Faded: StoryObj<typeof CaseStudyTeaserCard> = { args: { faded: true } };
