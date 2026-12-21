import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sparkle } from './Sparkle';
const meta: Meta<typeof Sparkle> = { title: 'WowStory/Sparkle', component: Sparkle, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof Sparkle> = {};
export const Twinkle: StoryObj<typeof Sparkle> = { args: { twinkle: true, size: 32 } };
