import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobileHeader } from './MobileHeader';
const meta: Meta<typeof MobileHeader> = { title: 'Navigation/MobileHeader', component: MobileHeader, parameters: { layout: 'fullscreen' }, argTypes: { theme: { control: 'inline-radio', options: ['light', 'dark'] } } };
export default meta;
export const Light: StoryObj<typeof MobileHeader> = {};
export const Dark: StoryObj<typeof MobileHeader> = { args: { theme: 'dark' } };
