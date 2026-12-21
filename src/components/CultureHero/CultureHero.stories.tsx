import type { Meta, StoryObj } from '@storybook/react-vite';
import { CultureHero } from './CultureHero';
const slot = (label: string) => <div style={{ display: 'grid', placeItems: 'center', border: '1px dashed #bf8208', boxSizing: 'border-box', fontSize: 13 }}>{label}</div>;
const meta: Meta<typeof CultureHero> = { title: 'Sections/CultureHero', component: CultureHero, parameters: { layout: 'fullscreen' }, args: { title: <>Reflection of the <em>culture</em> our people create every day.</>, items: ['photo 1', 'photo 2', 'award', 'photo 3', 'photo 4'].map(slot) } };
export default meta;
export const Collage1: StoryObj<typeof CultureHero> = {};
export const Collage2: StoryObj<typeof CultureHero> = { args: { collage: 2 } };
export const Collage3: StoryObj<typeof CultureHero> = { args: { collage: 3 } };
