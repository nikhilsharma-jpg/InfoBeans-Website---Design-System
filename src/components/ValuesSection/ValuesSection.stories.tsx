import type { Meta, StoryObj } from '@storybook/react-vite';
import { ValuesSection } from './ValuesSection';
const meta: Meta<typeof ValuesSection> = { title: 'Sections/ValuesSection', component: ValuesSection, parameters: { layout: 'fullscreen' }, args: { title: <>Our <em>Core</em> Values</>, items: [
  { title: 'Excellence', description: 'Striving to achieve and sustain outstanding performance that meets or exceeds expectations.' },
  { title: 'Ownership', description: 'Encouraging accountability and initiative, with team members acting as partners.' },
  { title: 'Openness', description: 'Promoting transparent communication and free exchange of ideas to build trust.' },
  { title: 'Compassion', description: 'Fostering a genuine willingness to understand and help others.' },
] } };
export default meta;
export const Default: StoryObj<typeof ValuesSection> = {};
