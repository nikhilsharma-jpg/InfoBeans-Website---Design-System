import type { Meta, StoryObj } from '@storybook/react-vite';
import { FullFooter } from './FullFooter';
const link = (label: string) => ({ label, href: `#${label.toLowerCase().replace(/\W+/g, '-')}` });
const footer = {
  groups: [
    { title: 'Disciplines', links: ['Design', 'GCC', 'Platform Assessment', 'High-Tech Business', 'BFSI', 'Manufacturing'].map(link) },
    { title: 'Innovation', links: ['Expona AI', 'Insane SDD', 'ServiceNow HRSD', 'Stanza'].map(link) },
    { title: 'Insights', links: ['Blog', 'WoW Podcast', 'True Stories'].map(link) },
    { title: 'About', links: ['Our Story', 'Our Team', 'Enterprise Readiness', 'Careers', 'Contact Us'].map(link) },
  ],
  social: [{ name: 'linkedin' as const, href: '#', label: 'LinkedIn' }, { name: 'x' as const, href: '#', label: 'X' }],
  legalLinks: [link('Disclaimer'), link('Privacy Policy')],
  copyright: '© Copyright 2026 InfoBeans',
};
const meta: Meta<typeof FullFooter> = { title: 'Sections/FullFooter', component: FullFooter, parameters: { layout: 'fullscreen' }, args: { footer, banner: { title: 'InfoBeans is now a Select Services Partner in the Claude Partner Network.', action: { label: 'See how we build', href: '#' } } } };
export default meta;
export const Default: StoryObj<typeof FullFooter> = {};
