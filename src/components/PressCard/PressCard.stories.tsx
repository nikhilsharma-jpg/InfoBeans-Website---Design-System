import type { Meta, StoryObj } from '@storybook/react-vite';
import { PressCard } from './PressCard';
const meta: Meta<typeof PressCard> = { title: 'Cards/PressCard', component: PressCard, parameters: { layout: 'padded' }, args: { date: 'June 2026', source: 'CNBC', title: 'CNBC disruptor 50' } };
export default meta;
export const Default: StoryObj<typeof PressCard> = {};
export const WithVisit: StoryObj<typeof PressCard> = { args: { onVisit: () => {} }, parameters: { docs: { description: { story: 'Hover or focus the card to show the Visit button.' } } } };
