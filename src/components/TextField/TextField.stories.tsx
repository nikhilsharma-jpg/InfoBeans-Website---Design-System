import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
const meta: Meta<typeof TextField> = {
  title: 'Forms/TextField', component: TextField,
  args: { label: 'First Name', placeholder: 'First Name', size: 'medium', required: true, disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['small', 'medium', 'large'] }, error: { control: 'text' } },
};
export default meta;
type Story = StoryObj<typeof TextField>;
export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'Jane' } };
export const Error: Story = { args: { error: 'This field is required' } };
export const Disabled: Story = { args: { disabled: true } };
export const Sizes: Story = { render: (a) => <div style={{ display: 'grid', gap: 24 }}>{(['small', 'medium', 'large'] as const).map((s) => <TextField {...a} key={s} size={s} />)}</div> };
