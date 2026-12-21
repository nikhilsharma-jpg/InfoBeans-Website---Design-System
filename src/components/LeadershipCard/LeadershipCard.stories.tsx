import type { Meta, StoryObj } from '@storybook/react-vite';
import { LeadershipCard } from './LeadershipCard';
const portrait = <div style={{ width: '46%', height: '82%', border: '1px dashed #bf8208', background: '#fff', display: 'grid', placeItems: 'center', fontSize: 13 }}>portrait slot</div>;
const meta: Meta<typeof LeadershipCard> = { title: 'Cards/LeadershipCard', component: LeadershipCard, parameters: { layout: 'fullscreen' }, args: {
  title: <>This is more <em>common than you think</em></>,
  children: 'Teams invest in ServiceNow with the right intent, but things get harder than they should. We focus on understanding what’s there, fixing what matters, and making it work better.',
  name: 'Dheeraj Deode', role: 'Director, ServiceNow Practice at InfoBeans', linkHref: '#', portrait,
} };
export default meta;
export const Default: StoryObj<typeof LeadershipCard> = {};
