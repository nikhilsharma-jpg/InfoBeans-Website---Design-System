import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryProgress } from './StoryProgress';
const meta: Meta<typeof StoryProgress> = { title: 'WowStory/StoryProgress', component: StoryProgress, args: { step: 1 }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Step1: StoryObj<typeof StoryProgress> = { args: { step: 1 } };
export const Step2: StoryObj<typeof StoryProgress> = { args: { step: 2 } };
export const Step3: StoryObj<typeof StoryProgress> = { args: { step: 3 } };
export const Step4: StoryObj<typeof StoryProgress> = { args: { step: 4 } };
