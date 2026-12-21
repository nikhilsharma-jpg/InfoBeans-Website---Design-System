import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryContent } from './StoryContent';
const meta: Meta<typeof StoryContent> = { title: 'WowStory/StoryContent', component: StoryContent, args: { title: 'The 8,000-Mile Hug The Story Behind Our First WOW! Moments', quote: '“With every delivery, people told her they felt less distant from the people they loved.”', children: <><p>In the early 2000s, Paridhi was part of a small team in Indore running aapkaindore.com, helping people living abroad send gifts back home.</p><p>She used to run the operations and made follow-up calls to check if everything had arrived.</p></> }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof StoryContent> = {};
