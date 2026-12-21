import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobApplicationForm } from './JobApplicationForm';
const meta: Meta<typeof JobApplicationForm> = { title: 'Careers/JobApplicationForm', component: JobApplicationForm, args: { privacyHref: '#privacy', onSubmit: (e) => e.preventDefault() } };
export default meta;
export const Default: StoryObj<typeof JobApplicationForm> = {};
export const Columns: StoryObj<typeof JobApplicationForm> = { args: { layout: 'columns' } };
