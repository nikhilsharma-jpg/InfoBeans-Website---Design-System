import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuAccordionRow } from './MenuAccordionRow';
const meta: Meta<typeof MenuAccordionRow> = { title: 'Navigation/MenuAccordionRow', component: MenuAccordionRow, decorators: [(S) => <div style={{ background: '#373742', padding: 24, maxWidth: 342 }}><S /></div>], args: { title: 'About', children: 'Our Story, Our Team, Careers' } };
export default meta;
export const Collapsed: StoryObj<typeof MenuAccordionRow> = {};
export const Open: StoryObj<typeof MenuAccordionRow> = { args: { defaultOpen: true } };
