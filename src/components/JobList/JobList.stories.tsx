import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobList } from './JobList';
const job = (title: string, location = 'Indore, Madhya Pradesh') => ({ title, location, tags: ['5+ Years', 'Full Time'], href: '#' });
const meta: Meta<typeof JobList> = { title: 'Careers/JobList', component: JobList, parameters: { layout: 'padded' }, args: { groups: [
  { department: 'Engineering', jobs: [job('Engineering Manager, Products'), job('Senior Engineering Manager, Products', 'Indore CITP, Pune – Baner, Pune – Viman Nagar'), job('Senior Infrastructure Engineer')] },
  { department: 'Sales', jobs: [job('GTM Intern')] },
] } };
export default meta;
export const Default: StoryObj<typeof JobList> = {};
