import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuLink } from './MenuLink';
const meta: Meta<typeof MenuLink> = { title: 'Navigation/MenuLink', component: MenuLink, args: { children: 'Text here', href: '#' }, globals: { backgrounds: { value: 'dark' } }, decorators: [(S) => <div style={{ padding: 20, background: 'var(--fills-primary)', width: 340 }}><S /></div>] };
export default meta;
export const Default: StoryObj<typeof MenuLink> = {};
export const WithSubtitle: StoryObj<typeof MenuLink> = { args: { subtitle: 'Text here' } };
