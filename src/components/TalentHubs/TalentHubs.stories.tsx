import type { Meta, StoryObj } from '@storybook/react-vite';
import { TalentHubs } from './TalentHubs';
const open = ['Available', 'Available'];
const meta: Meta<typeof TalentHubs> = { title: 'Sections/TalentHubs', component: TalentHubs, parameters: { layout: 'fullscreen' }, args: {
  title: <>India's best talent. <em>Your competitive edge.</em></>,
  description: 'Access specialized talent across digital engineering, enterprise platforms, AI, data, and product development, with established hiring ecosystems across India’s key technology hubs.',
  columns: [{ title: 'Co-Located at InfoBeans', subtitle: 'Day-one-ready' }, { title: 'Standalone GCC', subtitle: 'Your own space' }, { title: 'Co-Working GCC', subtitle: 'Shared, fastest' }],
  hubs: [
    { city: 'Indore', values: ['HQ Center', ...open] }, { city: 'Pune', values: ['2 Offices', ...open] }, { city: 'Chennai', values: ['1 Office', ...open] },
    { city: 'Bengaluru', values: ['Underway', ...open], status: 'underway' }, { city: 'Hyderabad', values: ['Planned', ...open], status: 'planned' },
  ],
} };
export default meta;
export const Default: StoryObj<typeof TalentHubs> = {};
