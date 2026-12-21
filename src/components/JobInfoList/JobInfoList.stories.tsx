import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobInfoList } from './JobInfoList';
const meta: Meta<typeof JobInfoList> = { title: 'Careers/JobInfoList', component: JobInfoList, args: { items: [
  { label: 'Location', value: 'Remote' },
  { label: 'Employment Type', value: 'Full time' },
  { label: 'Location Type', value: 'Remote' },
  { label: 'Department', value: 'Customer Experience' },
  { label: 'Compensation', value: '$75K – $90K' },
] } };
export default meta;
export const Default: StoryObj<typeof JobInfoList> = {};
