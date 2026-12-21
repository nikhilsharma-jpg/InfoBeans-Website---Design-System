import type { Meta, StoryObj } from '@storybook/react-vite';
import { QuestionCard } from './QuestionCard';
const meta: Meta<typeof QuestionCard> = { title: 'Cards/QuestionCard', component: QuestionCard, args: { label: 'Legacy Modernization', children: 'Our product still works. But is the experience holding back adoption, efficiency, or growth?' } };
export default meta;
export const Default: StoryObj<typeof QuestionCard> = {};
