import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomDrawer } from './BottomDrawer';
const meta: Meta<typeof BottomDrawer> = { title: 'Expona/BottomDrawer', component: BottomDrawer, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof BottomDrawer> = {};
