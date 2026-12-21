import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetricRows } from './MetricRows';
const meta: Meta<typeof MetricRows> = { title: 'Foundation/MetricRows', component: MetricRows, args: { items: [{ title: '26+ years', description: 'Experience across ServiceNow, Salesforce, cloud, data, AI, and custom digital products.' }, { title: 'Global delivery', description: 'Teams across locations.' }, { title: 'Cross-functional', description: 'Design, engineering and platforms together.' }, { title: 'Environmental Responsibility', description: 'Green initiatives in how we work.' }] }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof MetricRows> = {};
