import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaChatResponse } from './ExponaChatResponse';
const answer = 'InfoBeans’ AI capabilities span four areas: Expona AI 2.0 (context-trained agents), agentic AI development, AI-led QA automation via Playwright, and Insane SDD.';
const meta: Meta<typeof ExponaChatResponse> = { title: 'Expona/ExponaChatResponse', component: ExponaChatResponse, args: { onCopy: () => {}, onShare: () => {} } };
export default meta;
export const Waiting: StoryObj<typeof ExponaChatResponse> = {};
export const Expanded: StoryObj<typeof ExponaChatResponse> = { args: { children: answer } };
export const Dark: StoryObj<typeof ExponaChatResponse> = { args: { theme: 'dark', children: answer } };
