import type { Meta, StoryObj } from '@storybook/react-vite';
import { RoleCard } from '../RoleCard/RoleCard';
import { RoleSection } from './RoleSection';
const meta: Meta<typeof RoleSection> = { title: 'Sections/RoleSection', component: RoleSection, parameters: { layout: 'fullscreen' }, args: {
  title: <>A few roles we’re <em>excited</em> about</>,
  children: <>
    <RoleCard department="Engineering" title="Senior Engineering Manager, Products" meta="Full Time, Indore, Madhya Pradesh" experience="Experience: 5+ years" />
    <RoleCard department="Engineering" title="Engineering Manager, Products" meta="Full Time, Indore, Madhya Pradesh" experience="Experience: 5+ years" />
    <RoleCard department="Sales" title="GTM Intern" meta="Full Time, Pune" experience="Experience: 5+ years" />
  </>,
} };
export default meta;
export const Default: StoryObj<typeof RoleSection> = {};
