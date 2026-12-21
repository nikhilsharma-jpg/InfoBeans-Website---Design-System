import type { Meta, StoryObj } from '@storybook/react-vite';
import { WowBox } from './WowBox';
const meta: Meta<typeof WowBox> = { title: 'Primitives/WowBox', component: WowBox, args: { label: 'WoW box' } };
export default meta;
export const Still: StoryObj<typeof WowBox> = { args: { width: 68 } };
export const Animated: StoryObj<typeof WowBox> = { args: { animated: true, caption: 'Coming soon' } };
