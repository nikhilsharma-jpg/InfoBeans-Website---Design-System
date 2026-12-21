import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaBottomSection } from './ExponaBottomSection';
const meta: Meta<typeof ExponaBottomSection> = { title: 'Expona/ExponaBottomSection', component: ExponaBottomSection, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ExponaBottomSection> = {};
export const Hover: StoryObj<typeof ExponaBottomSection> = { args: { intro: true } };
