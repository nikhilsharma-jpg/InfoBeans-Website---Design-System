import type { Meta, StoryObj } from '@storybook/react-vite';
import { StepIndicator } from './StepIndicator';
const meta: Meta<typeof StepIndicator> = { title: 'Primitives/StepIndicator', component: StepIndicator, args: { steps: ['What we deliver', 'How we work', 'What changes', 'Proof'], onSelect: () => {} } };
export default meta;
export const First: StoryObj<typeof StepIndicator> = {};
export const Third: StoryObj<typeof StepIndicator> = { args: { step: 3 } };
