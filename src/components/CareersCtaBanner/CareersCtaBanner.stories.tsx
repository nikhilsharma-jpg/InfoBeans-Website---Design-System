import type { Meta, StoryObj } from '@storybook/react-vite';
import { CareersCtaBanner } from './CareersCtaBanner';
const video = <div style={{ aspectRatio: '16 / 9', background: '#000', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 14 }}>video slot</div>;
const meta: Meta<typeof CareersCtaBanner> = { title: 'Sections/CareersCtaBanner', component: CareersCtaBanner, parameters: { layout: 'fullscreen' } };
export default meta;
export const ArrowFilled: StoryObj<typeof CareersCtaBanner> = {};
export const ArrowOutline: StoryObj<typeof CareersCtaBanner> = { args: { art: 'outline' } };
export const Video: StoryObj<typeof CareersCtaBanner> = { args: { media: video } };
