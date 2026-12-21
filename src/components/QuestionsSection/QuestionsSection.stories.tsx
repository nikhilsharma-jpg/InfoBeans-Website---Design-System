import type { Meta, StoryObj } from '@storybook/react-vite';
import { QuestionCard } from '../QuestionCard/QuestionCard';
import { QuestionsSection } from './QuestionsSection';
const meta: Meta<typeof QuestionsSection> = { title: 'Sections/QuestionsSection', component: QuestionsSection, parameters: { layout: 'fullscreen' }, args: {
  title: 'What keeps coming up in ServiceNow conversations',
  children: <>
    <QuestionCard label="Modernization">Tell me about a time you solved a 'legacy' problem with AI solution?</QuestionCard>
    <QuestionCard label="Governance">Our HR team runs on heroics, not process. Can ServiceNow fix that?</QuestionCard>
    <QuestionCard label="X-factor">ServiceNow works well. It just looks like it was built in 2009. Can we fix that?</QuestionCard>
  </>,
} };
export default meta;
export const Default: StoryObj<typeof QuestionsSection> = {};
