import type { Meta, StoryObj } from '@storybook/react-vite';
import { LogoStrip } from './LogoStrip';
const logos = ['Salesforce', 'Codiant', 'Accenture', 'Softude', 'TCS'].map((n) => <span key={n} style={{ border: '1px dashed #bf8208', padding: '8px 16px', fontSize: 13 }}>{n} logo</span>);
const meta: Meta<typeof LogoStrip> = { title: 'Sections/LogoStrip', component: LogoStrip, parameters: { layout: 'fullscreen' }, args: { title: <>Our <em>Placement</em> Partners</>, logos } };
export default meta;
export const Default: StoryObj<typeof LogoStrip> = {};
export const WithoutTitle: StoryObj<typeof LogoStrip> = { args: { title: undefined } };
