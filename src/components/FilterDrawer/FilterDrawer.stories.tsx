import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FilterDrawer } from './FilterDrawer';
const groups = [{ id: 'industry', label: 'Industry', options: ['Artificial Intelligence (AI)', 'Healthcare', 'Logistics', 'Human Resources', 'Tech Innovators'] }, { id: 'useCase', label: 'Use case', options: ['Automation', 'Analytics'] }];
const meta: Meta<typeof FilterDrawer> = { title: 'TrueStories/FilterDrawer', component: FilterDrawer, args: { groups, selected: { industry: ['Human Resources', 'Tech Innovators'] }, resultCount: 8, onChange: () => {} }, render: function Render(args) { const [selected, setSelected] = useState(args.selected); return <FilterDrawer {...args} selected={selected} onChange={setSelected} />; } };
export default meta;
export const Default: StoryObj<typeof FilterDrawer> = {};
