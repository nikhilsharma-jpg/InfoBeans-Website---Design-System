import type { Meta, StoryObj } from '@storybook/react-vite';
import { TypewriterHeadline } from './TypewriterHeadline';
const meta: Meta<typeof TypewriterHeadline> = { title: 'CaseStudy/TypewriterHeadline', component: TypewriterHeadline, args: { text: 'The roles whose Monday morning quietly changed' } };
export default meta;
export const Typing: StoryObj<typeof TypewriterHeadline> = {};
export const Midway: StoryObj<typeof TypewriterHeadline> = { args: { characters: 16 } };
export const Complete: StoryObj<typeof TypewriterHeadline> = { args: { characters: 45 } };
