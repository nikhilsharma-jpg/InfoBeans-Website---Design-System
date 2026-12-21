import type { Meta, StoryObj } from '@storybook/react-vite';
import { PartnersStrip } from './PartnersStrip';
const partners = ['Claude', 'Salesforce', 'ServiceNow', 'Microsoft', 'Oracle'].map((n) => <span key={n} style={{ background: '#fff', color: '#373742', padding: '20px 16px', fontSize: 13 }}>{n} badge</span>);
const meta: Meta<typeof PartnersStrip> = { title: 'Navigation/PartnersStrip', component: PartnersStrip, args: { partners }, decorators: [(S) => <div style={{ background: '#373742', padding: 24 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof PartnersStrip> = {};
