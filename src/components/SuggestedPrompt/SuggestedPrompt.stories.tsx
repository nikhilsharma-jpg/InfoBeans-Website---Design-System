import type { Meta, StoryObj } from '@storybook/react-vite';
import { SuggestedPrompt } from './SuggestedPrompt';
const meta: Meta<typeof SuggestedPrompt> = { title: 'Expona/SuggestedPrompt', component: SuggestedPrompt, args: { children: 'What are the most effective CPQ strategies in Salesforce?' } };
export default meta;
export const Default: StoryObj<typeof SuggestedPrompt> = {};
export const Hover: StoryObj<typeof SuggestedPrompt> = { args: { 'data-force': 'hover' } as never };
