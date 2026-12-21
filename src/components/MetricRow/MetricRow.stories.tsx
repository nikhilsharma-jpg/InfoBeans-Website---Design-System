import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetricRow } from './MetricRow';
const meta: Meta<typeof MetricRow> = { title: 'Product/MetricRow', component: MetricRow, args: { label: 'Storage cost cut', value: '~ 85%' }, decorators: [(S) => <ul style={{ margin: 0, padding: 0, listStyle: 'none', maxWidth: 302 }}><S /></ul>] };
export default meta;
export const Default: StoryObj<typeof MetricRow> = {};
