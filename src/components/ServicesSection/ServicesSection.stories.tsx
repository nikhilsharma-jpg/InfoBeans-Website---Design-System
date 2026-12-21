import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceAccordion } from '../ServiceAccordion/ServiceAccordion';
import { ServicesSection } from './ServicesSection';
const names = ['Consulting services', 'Implementation services', 'Managed platform support', 'Design-led experience', 'Integrations'];
const meta: Meta<typeof ServicesSection> = { title: 'Sections/ServicesSection', component: ServicesSection, parameters: { layout: 'fullscreen' }, args: {
  title: 'Modernize, automate, and elevate every workflow.',
  children: names.map((n, i) => <ServiceAccordion key={n} title={n} defaultExpanded={i === 0}>Consulting, advisory and digital adoption services, solution architecture and implementation advisory.</ServiceAccordion>),
} };
export default meta;
export const Default: StoryObj<typeof ServicesSection> = {};
