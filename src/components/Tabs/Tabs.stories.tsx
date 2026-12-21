import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, type TabsProps } from './Tabs';
const items = [{ value: 'a', label: 'Strategy' }, { value: 'b', label: 'Design' }, { value: 'c', label: 'Build' }, { value: 'd', label: 'Disabled', disabled: true }];
function Demo(p: TabsProps) { const [v, set] = useState(p.value); return <Tabs {...p} value={v} onChange={set} />; }
const meta: Meta<typeof Tabs> = { title: 'Navigation/Tabs', component: Tabs, args: { items, value: 'a', size: 'md', 'aria-label': 'Sections' }, argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } }, render: (a) => <Demo {...a} /> };
export default meta;
export const Default: StoryObj<typeof Tabs> = {};
