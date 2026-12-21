import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryBackdrop } from './StoryBackdrop';
const meta: Meta<typeof StoryBackdrop> = { title: 'WowStory/StoryBackdrop', component: StoryBackdrop, args: { children: <div style={{ height: 160 }} /> } };
export default meta;
export const Default: StoryObj<typeof StoryBackdrop> = {};
