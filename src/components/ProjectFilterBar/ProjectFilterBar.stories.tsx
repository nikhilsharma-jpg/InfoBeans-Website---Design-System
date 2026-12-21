import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ProjectFilterBar } from './ProjectFilterBar';
const groups = [{ id: 'industry', label: 'industry', options: ['Artificial Intelligence (AI)', 'Healthcare', 'Logistics', 'Human Resources', 'Tech Innovators'] }, { id: 'useCase', label: 'use case', options: ['Automation', 'Analytics'] }, { id: 'technology', label: 'technology', options: ['Salesforce', 'ServiceNow'] }];
const meta: Meta<typeof ProjectFilterBar> = { title: 'TrueStories/ProjectFilterBar', component: ProjectFilterBar, args: { count: 18, groups, selected: {}, onChange: () => {} }, parameters: { layout: 'fullscreen' }, render: function Render(args) { const [selected, setSelected] = useState(args.selected); return <div style={{ minHeight: 440 }}><ProjectFilterBar {...args} selected={selected} onChange={setSelected} /></div>; } };
export default meta;
export const Default: StoryObj<typeof ProjectFilterBar> = {};
export const DropdownOpen: StoryObj<typeof ProjectFilterBar> = { args: { defaultOpenGroup: 'industry' } };
export const FiltersSelected: StoryObj<typeof ProjectFilterBar> = { args: { defaultOpenGroup: 'industry', selected: { industry: ['Human Resources', 'Tech Innovators'] } } };
