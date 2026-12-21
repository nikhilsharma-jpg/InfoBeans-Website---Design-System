import type { Meta, StoryObj } from '@storybook/react-vite';
import { LargeTestimonial } from './LargeTestimonial';
const meta: Meta<typeof LargeTestimonial> = { title: 'Sections/LargeTestimonial', component: LargeTestimonial, parameters: { layout: 'fullscreen' }, args: { children: '“What you did in 6 weeks would have taken Google 18 months”', author: 'Narayana Moorthy, CEO', company: 'Aqueil Solutions', logo: <span style={{ fontSize: 13 }}>logo slot</span> } };
export default meta;
export const Default: StoryObj<typeof LargeTestimonial> = {};
