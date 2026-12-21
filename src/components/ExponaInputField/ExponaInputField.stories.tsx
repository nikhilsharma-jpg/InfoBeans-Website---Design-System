import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaInputField } from './ExponaInputField';
const meta: Meta<typeof ExponaInputField> = { title: 'Expona/ExponaInputField', component: ExponaInputField };
export default meta;
export const Default: StoryObj<typeof ExponaInputField> = {};
export const Filled: StoryObj<typeof ExponaInputField> = { args: { defaultValue: 'Tell me about your ServiceNow capabilities' } };
