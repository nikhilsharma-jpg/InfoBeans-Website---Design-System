import type { Meta, StoryObj } from '@storybook/react-vite';
import { StagesTimeline } from './StagesTimeline';
const meta: Meta<typeof StagesTimeline> = { title: 'Product/StagesTimeline', component: StagesTimeline, args: { stages: Array.from({ length: 4 }, () => ({ title: 'Before the work starts', description: 'We align on goals, constraints, risks, stakeholders, platform state, and approval needs.', tags: ['Discovery', 'Architecture', 'Risk Register'] })) }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof StagesTimeline> = {};
