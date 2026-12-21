import type { Meta, StoryObj } from '@storybook/react-vite';
import { VideoShowcase } from './VideoShowcase';
const meta: Meta<typeof VideoShowcase> = { title: 'Foundation/VideoShowcase', component: VideoShowcase, args: { title: 'Client Speaks', description: 'Watch our clients talk about their achievements, learnings, and the road to transformation – what worked, what didn’t, and what they learned along the way.' }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof VideoShowcase> = {};
