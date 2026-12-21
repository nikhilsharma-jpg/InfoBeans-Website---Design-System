import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuColumn } from './MenuColumn';
const meta: Meta<typeof MenuColumn> = { title: 'Navigation/MenuColumn', component: MenuColumn, decorators: [(S) => <div style={{ background: '#373742', padding: 24 }}><S /></div>], args: { title: 'Strategy', links: [{ label: 'Expona AI', href: '#a', subtitle: 'Embeddable AI agent' }, { label: 'Managed Services', href: '#b' }, { label: 'Insane SDD', href: '#c' }] } };
export default meta;
export const Default: StoryObj<typeof MenuColumn> = {};
