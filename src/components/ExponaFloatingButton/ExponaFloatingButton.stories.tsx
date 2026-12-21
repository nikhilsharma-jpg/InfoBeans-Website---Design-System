import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaFloatingButton } from './ExponaFloatingButton';
const meta: Meta<typeof ExponaFloatingButton> = { title: 'Expona/ExponaFloatingButton', component: ExponaFloatingButton };
export default meta;
export const Default: StoryObj<typeof ExponaFloatingButton> = {};
export const Expanded: StoryObj<typeof ExponaFloatingButton> = { args: { expanded: true } };
