import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryCard } from './StoryCard';
const meta: Meta<typeof StoryCard> = { title: 'WowStory/StoryCard', component: StoryCard, args: { title: 'A Man Who Could Have Kept Driving', name: 'Jitendra Patidar' } };
export default meta;
export const Large: StoryObj<typeof StoryCard> = {};
export const Small: StoryObj<typeof StoryCard> = { args: { size: 'small' } };
export const Wide: StoryObj<typeof StoryCard> = { args: { size: 'wide', title: 'A few seconds, worth a lifetime', name: 'Ritesh Yadav' } };
export const WideHover: StoryObj<typeof StoryCard> = { args: { size: 'wide', title: 'A few seconds, worth a lifetime', name: 'Ritesh Yadav', 'data-force': 'hover' } as never };
