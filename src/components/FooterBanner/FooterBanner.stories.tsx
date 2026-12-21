import type { Meta, StoryObj } from '@storybook/react-vite';
import { FooterBanner } from './FooterBanner';
const avatar = (n: number) => <span key={n} />;
const meta: Meta<typeof FooterBanner> = { title: 'Sections/FooterBanner', component: FooterBanner, parameters: { layout: 'fullscreen' } };
export default meta;
export const PartnerAnnouncement: StoryObj<typeof FooterBanner> = { args: { title: 'InfoBeans is now a Select Services Partner in the Claude Partner Network.', action: { label: 'See how we build', href: '#' } } };
export const NewMembers: StoryObj<typeof FooterBanner> = { args: { title: 'Meet our newest InfoBeans Members', members: { avatars: [1, 2, 3].map(avatar), summary: '3 new members this month', tags: ['ServiceNow', 'Salesforce', 'Azure'] } } };
export const Podcast: StoryObj<typeof FooterBanner> = { args: { title: 'Beyond what you see, there’s a story behind it.', action: { label: 'WoW Podcast', href: '#' }, wave: true } };
export const OurStory: StoryObj<typeof FooterBanner> = { args: { title: '22 years of building enterprise software', action: { label: 'Our story', href: '#', variant: 'outline' } } };
