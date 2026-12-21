import type { Meta, StoryObj } from '@storybook/react-vite';
import { DarkListSection } from './DarkListSection';
const meta: Meta<typeof DarkListSection> = { title: 'Sections/DarkListSection', component: DarkListSection, parameters: { layout: 'fullscreen' }, args: { title: <>Types of <em>Technology projects</em></>, items: ['Design system build', 'Platform modernization', 'Agentic workflows', 'Data platforms', 'Cloud migration', 'Experience design', 'Integrations', 'Managed support'] } };
export default meta;
export const Default: StoryObj<typeof DarkListSection> = {};
