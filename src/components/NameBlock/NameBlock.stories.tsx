import type { Meta, StoryObj } from '@storybook/react-vite';
import { NameBlock } from './NameBlock';
const meta: Meta<typeof NameBlock> = { title: 'WowStory/NameBlock', component: NameBlock, args: { name: 'Paridhi Jain', designation: 'Backbone of Finance and Accounts' }, decorators: [(S) => <div style={{ background: '#0b1415', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof NameBlock> = {};
