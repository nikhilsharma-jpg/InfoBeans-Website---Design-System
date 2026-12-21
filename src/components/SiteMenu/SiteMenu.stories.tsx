import type { Meta, StoryObj } from '@storybook/react-vite';
import { SiteMenu } from './SiteMenu';
const links = (...names: string[]) => names.map((n) => ({ label: n, href: `#${n.toLowerCase().replace(/\W+/g, '-')}` }));
const partners = ['Claude', 'Salesforce', 'ServiceNow', 'Microsoft', 'Oracle'].map((n) => <span key={n} style={{ background: '#fff', color: '#373742', padding: '20px 16px', fontSize: 13 }}>{n} badge</span>);
const meta: Meta<typeof SiteMenu> = { title: 'Navigation/SiteMenu', component: SiteMenu, parameters: { layout: 'fullscreen' }, args: {
  languages: ['EN', 'DE'], language: 'EN', wowHref: '#', partners, onClose: () => {},
  sections: [
    { title: 'Services', groups: [{ title: 'Strategy', links: links('ServiceNow', 'Salesforce', 'AI-Led Engineering', 'Partnerships') }] },
    { title: 'Innovation', groups: [{ title: 'Products', links: links('Expona AI', 'Managed Services', 'Insane SDD', 'ServiceNow HRSD') }] },
    { title: 'About', groups: [{ title: 'Company', links: links('Our Story', 'Our Team', 'Careers') }] },
  ],
} };
export default meta;
export const Default: StoryObj<typeof SiteMenu> = {};
