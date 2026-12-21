import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardBase } from './CardBase';
const meta: Meta<typeof CardBase> = { title: 'Primitives/CardBase', component: CardBase, args: { shape: 'square', style: { width: 326, height: 266 } }, argTypes: { shape: { control: 'inline-radio', options: ['square', 'rectangle'] } } };
export default meta;
export const Square: StoryObj<typeof CardBase> = {};
export const Rectangle: StoryObj<typeof CardBase> = { args: { shape: 'rectangle', style: { width: 326, height: 84 } } };
