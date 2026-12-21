import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
const l = (...a: string[]) => a.map((label) => ({ label, href: '#' + label.toLowerCase().replace(/\W+/g, '-') }));
const args = {
  groups: [
    { title: 'Disciplines', links: l('Design', 'GCC', 'Platform Assessment', 'High-Tech Business', 'BFSI', 'Manufacturing', 'Storage & Virtualization', 'ServiceNow', 'Salesforce', 'AI-led Engineering') },
    { title: 'Innovation', links: l('Expona AI', 'Insane SDD', 'ServiceNow HRSD', 'Stanza', 'BeanTrail for Salesforce') },
    { title: 'Insights', links: l('Blog', 'WOW Podcast', 'True Stories') },
    { title: 'About', links: l('Our Story', 'Our Team', 'Enterprise Readiness', 'Foundation', 'Investors', 'Careers', 'Contact Us') },
  ],
  social: [{ name: 'linkedin', href: '#', label: 'LinkedIn' }, { name: 'x', href: '#', label: 'X' }, { name: 'instagram', href: '#', label: 'Instagram' }, { name: 'facebook', href: '#', label: 'Facebook' }] as const,
  legalLinks: l('Disclaimer', 'Privacy Policy'),
  copyright: '© Copyright 2026 InfoBeans',
};
const meta: Meta<typeof Footer> = { title: 'Navigation/Footer', component: Footer, parameters: { layout: 'fullscreen' }, args: { ...args, social: [...args.social] } };
export default meta;
export const Desktop: StoryObj<typeof Footer> = {};
export const Mobile: StoryObj<typeof Footer> = { globals: { viewport: { value: 'mobile1' } }, decorators: [(S) => <div style={{ width: 390 }}><S /></div>] };
