import type { Meta, StoryObj } from '@storybook/react-vite';
import { TestimonialCard } from './TestimonialCard';
const meta: Meta<typeof TestimonialCard> = { title: 'Cards/TestimonialCard', component: TestimonialCard, args: { eyebrow: "The Trust We've Earned", heading: 'Aligned on the goal, expert in the platform.', author: 'Peter Mundiguing', role: 'Vendor Master Data Process Expert, Merck', children: 'The Team knows how to manage urgent situations. There are times that they have to fix urgent defects or deadlines to meet which they are extending beyond the normal hours just to complete the needed fix, reflecting a sense of ownership.' } };
export default meta;
export const Default: StoryObj<typeof TestimonialCard> = {};
