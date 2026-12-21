import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaHeader } from './ExponaHeader';
const meta: Meta<typeof ExponaHeader> = { title: 'Expona/ExponaHeader', component: ExponaHeader, parameters: { layout: 'fullscreen' } };
export default meta;
export const Expona: StoryObj<typeof ExponaHeader> = {};
export const Website: StoryObj<typeof ExponaHeader> = { args: { type: 'website' } };
