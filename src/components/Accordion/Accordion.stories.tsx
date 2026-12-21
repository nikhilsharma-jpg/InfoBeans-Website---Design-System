import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';
const meta: Meta<typeof Accordion> = { title: 'Navigation/Accordion', component: Accordion, args: { title: 'Accordion', children: 'Slot content goes here.' } };
export default meta;
export const Collapsed: StoryObj<typeof Accordion> = {};
export const Expanded: StoryObj<typeof Accordion> = { args: { defaultExpanded: true } };
