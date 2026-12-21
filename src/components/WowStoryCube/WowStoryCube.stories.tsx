import type { Meta, StoryObj } from '@storybook/react-vite';
import { WowStoryCube } from './WowStoryCube';
const meta: Meta<typeof WowStoryCube> = { title: 'Navigation/WowStoryCube', component: WowStoryCube, args: { href: '#' }, decorators: [(S) => <div style={{ background: '#373742', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof WowStoryCube> = {};
