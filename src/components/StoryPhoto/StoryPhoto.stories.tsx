import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryPhoto } from './StoryPhoto';
const meta: Meta<typeof StoryPhoto> = { title: 'WowStory/StoryPhoto', component: StoryPhoto, args: { children: <div style={{ background: 'linear-gradient(#676775,#2f2f39)' }} /> }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Hero: StoryObj<typeof StoryPhoto> = {};
export const Mobile: StoryObj<typeof StoryPhoto> = { args: { size: 'mobile' } };
