import type { Meta, StoryObj } from '@storybook/react-vite';
import { ShowcaseHero } from './ShowcaseHero';
const tiles = [1, 2, 3, 4, 5].map((n) => <div key={n} style={{ border: '1px dashed #bf8208', boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: 13 }}>shot {n}</div>);
const meta: Meta<typeof ShowcaseHero> = { title: 'Sections/ShowcaseHero', component: ShowcaseHero, parameters: { layout: 'fullscreen' }, args: { title: <>Modern product experiences,<br />designed for <em>AI-era workflows.</em></>, tiles } };
export default meta;
export const Tile1: StoryObj<typeof ShowcaseHero> = {};
export const Tile3: StoryObj<typeof ShowcaseHero> = { args: { featured: 2 } };
