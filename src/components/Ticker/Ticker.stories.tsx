import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ticker } from './Ticker';
const meta: Meta<typeof Ticker> = { title: 'Product/Ticker', component: Ticker, args: { items: ['No storage hit', 'No config request', 'No data loss', 'No surprises'] }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof Ticker> = {};
