import type { Meta, StoryObj } from '@storybook/react-vite';
import { Blinker } from './Blinker';
const meta: Meta<typeof Blinker> = { title: 'Expona/Blinker', component: Blinker, decorators: [(S) => <div style={{ fontSize: 32 }}>Type<S /></div>] };
export default meta;
export const Active: StoryObj<typeof Blinker> = {};
export const Default: StoryObj<typeof Blinker> = { args: { active: false } };
