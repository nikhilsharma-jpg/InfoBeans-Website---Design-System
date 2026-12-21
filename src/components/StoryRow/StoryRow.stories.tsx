import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryRow } from './StoryRow';
const meta: Meta<typeof StoryRow> = { title: 'TrueStories/StoryRow', component: StoryRow, args: { category: 'Governance', title: <>Scaled platform to support 5M+ users with <strong>zero downtime</strong> for a high-growth digital product company</>, tags: ['Retail', 'Fintech'] } };
export default meta;
export const Default: StoryObj<typeof StoryRow> = {};
export const Hover: StoryObj<typeof StoryRow> = { args: { 'data-force': 'hover' } as never };
export const Inactive: StoryObj<typeof StoryRow> = { args: { inactive: true } };
