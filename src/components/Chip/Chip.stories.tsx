import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';
const meta: Meta<typeof Chip> = { title: 'Primitives/Chip', component: Chip, args: { children: 'ServiceNow', variant: 'cream', size: 'md' }, argTypes: { variant: { control: 'inline-radio', options: ['default', 'cream'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } } };
export default meta;
type Story = StoryObj<typeof Chip>;
export const Cream: Story = {};
export const OnDark: Story = { args: { variant: 'default' }, globals: { backgrounds: { value: 'dark' } } };
