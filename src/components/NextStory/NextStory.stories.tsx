import type { Meta, StoryObj } from '@storybook/react-vite';
import { NextStory } from './NextStory';
const meta: Meta<typeof NextStory> = { title: 'WowStory/NextStory', component: NextStory, args: { name: 'Tarulata Champawat' }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof NextStory> = {};
