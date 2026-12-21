import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceAccordion } from './ServiceAccordion';
const meta: Meta<typeof ServiceAccordion> = { title: 'Cards/ServiceAccordion', component: ServiceAccordion, args: {
  title: 'Data Protection & Disaster Recovery Services',
  children: 'When downtime is not an option, we protect critical data and help systems recover quickly across applications, infrastructure, and cloud environments.',
  tags: ['Scope · Business case', 'Scope · Business case', 'Scope · Business case'],
} };
export default meta;
export const Collapsed: StoryObj<typeof ServiceAccordion> = {};
export const Expanded: StoryObj<typeof ServiceAccordion> = { args: { defaultExpanded: true } };
