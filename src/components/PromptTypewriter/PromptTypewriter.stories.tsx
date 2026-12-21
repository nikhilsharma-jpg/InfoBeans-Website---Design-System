import type { Meta, StoryObj } from '@storybook/react-vite';
import { PromptTypewriter } from './PromptTypewriter';
const meta: Meta<typeof PromptTypewriter> = { title: 'Expona/PromptTypewriter', component: PromptTypewriter, args: { prompts: ['Who are the founders?', 'What does InfoBeans do?', 'Check current job openings.', 'How is the company culture?', 'How can we set up CI/CD?'] } };
export default meta;
export const Large: StoryObj<typeof PromptTypewriter> = {};
export const Small: StoryObj<typeof PromptTypewriter> = { args: { size: 'small' } };
