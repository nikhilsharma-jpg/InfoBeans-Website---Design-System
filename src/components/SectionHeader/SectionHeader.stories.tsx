import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeader } from './SectionHeader';
const meta: Meta<typeof SectionHeader> = { title: 'Sections/SectionHeader', component: SectionHeader, args: { title: 'Enterprise platforms', index: '04', description: 'Experience across ServiceNow, Salesforce, cloud, data, AI, and custom digital products.' } };
export default meta;
export const WithDescription: StoryObj<typeof SectionHeader> = {};
export const TitleOnly: StoryObj<typeof SectionHeader> = { args: { description: undefined, index: undefined } };
