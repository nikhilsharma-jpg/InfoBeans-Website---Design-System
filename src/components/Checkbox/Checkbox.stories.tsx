import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
const meta: Meta<typeof Checkbox> = { title: 'Forms/Checkbox', component: Checkbox, args: { 'aria-label': 'Option', indeterminate: false, disabled: false } };
export default meta;
type Story = StoryObj<typeof Checkbox>;
export const Unselected: Story = {};
export const Selected: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = { args: { indeterminate: true } };
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 34px)', gap: 16 }}>
      {['selected', 'indeterminate', 'unselected'].flatMap((t) => ['active', 'hover', 'focused', 'disabled'].map((s) => (
        <Checkbox key={t + s} aria-label={`${t} ${s}`} checked={t === 'selected'} indeterminate={t === 'indeterminate'} readOnly disabled={s === 'disabled'} {...(s === 'hover' || s === 'focused' ? { 'data-force': s } : {})} />
      )))}
    </div>
  ),
};
export const WithLabel: Story = { render: () => <label className="type-body-small" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Checkbox />Subscribe to updates</label> };
