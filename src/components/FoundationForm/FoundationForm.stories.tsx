import type { Meta, StoryObj } from '@storybook/react-vite';
import { FoundationForm } from './FoundationForm';
const meta: Meta<typeof FoundationForm> = { title: 'Foundation/FoundationForm', component: FoundationForm, args: { options: { maritalStatus: ['Single', 'Married'], state: ['Madhya Pradesh'], city: ['Indore'], qualification: ['12th', 'Graduate'], familyIncome: ['Below 2 lakh'] } }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof FoundationForm> = {};
