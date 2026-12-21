import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceHero } from './ServiceHero';
const slot = (k: number) => <div key={k} style={{ width: 160, height: 160, border: '1px dashed #bf8208', display: 'grid', placeItems: 'center', fontSize: 13 }}>logo slot</div>;
const meta: Meta<typeof ServiceHero> = { title: 'Sections/ServiceHero', component: ServiceHero, parameters: { layout: 'fullscreen' }, args: {
  title: <>Make your ServiceNow<br />investment actually <em>pay off</em></>, media: [1, 2, 3].map(slot),
} };
export default meta;
export const Default: StoryObj<typeof ServiceHero> = {};
export const Scrolled: StoryObj<typeof ServiceHero> = { args: { scrolled: true } };
export const OneImage: StoryObj<typeof ServiceHero> = { args: { media: slot(1), title: <><em>Engineering the Future</em> of Banking, <em>Financial Services &amp; Insurance with AI</em></> } };
