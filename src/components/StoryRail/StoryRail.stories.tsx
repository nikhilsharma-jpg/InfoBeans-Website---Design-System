import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryRail } from './StoryRail';
const meta: Meta<typeof StoryRail> = { title: 'WowStory/StoryRail', component: StoryRail, args: { stories: ['Paridhi Jain', 'Tarulata Champawat', 'Ritesh Yadav', 'Jitendra Patidar'], active: 1 }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Active1: StoryObj<typeof StoryRail> = { args: { active: 1 } };
export const Active2: StoryObj<typeof StoryRail> = { args: { active: 2 } };
export const Active3: StoryObj<typeof StoryRail> = { args: { active: 3 } };
export const Active4: StoryObj<typeof StoryRail> = { args: { active: 4 } };
