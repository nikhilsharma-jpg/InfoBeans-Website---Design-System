import type { Meta, StoryObj } from '@storybook/react-vite';
import { TeamMemberCard } from './TeamMemberCard';
const photo = <div role="img" aria-label="Placeholder portrait" style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#d9d2c3,#a7a7b0)' }} />;
const meta: Meta<typeof TeamMemberCard> = { title: 'Cards/TeamMemberCard', component: TeamMemberCard, args: { name: 'Siddharth Sethi', title: 'Co-founder', photo, wowMoment: 'Watching my 2 sons play without a care in the world.', aimsTo: 'Make InfoBeans the best place to work in the entire universe. (phrase borrowed from my 5-year-old)', philosophy: 'Think beyond and big. Act immediately. Deliver thoughtfully.', social: { linkedin: '#', x: '#' } } };
export default meta;
export const Default: StoryObj<typeof TeamMemberCard> = {};
export const Minimal: StoryObj<typeof TeamMemberCard> = { args: { wowMoment: undefined, aimsTo: undefined, philosophy: undefined, social: undefined } };
