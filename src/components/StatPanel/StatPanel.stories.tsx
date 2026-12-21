import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatPanel } from './StatPanel';
const meta: Meta<typeof StatPanel> = { title: 'Foundation/StatPanel', component: StatPanel, args: { statement: 'InfoBeans is your end-to-end partner for building, managing, and scaling GCCs across India, from greenfield to full-scale transformation.', stats: [{ value: '32', unit: '%', label: 'Ticket Deflection' }, { value: '14', unit: 'k', label: 'Hours Saved / Year' }, { value: '<1', unit: 'yr', label: 'To Realize ROI' }, { value: '4.8', label: 'Employee CSAT (out of 5)' }] }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof StatPanel> = {};
