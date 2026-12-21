import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaDrawer } from './ExponaDrawer';
const meta: Meta<typeof ExponaDrawer> = { title: 'Navigation/ExponaDrawer', component: ExponaDrawer, parameters: { layout: 'fullscreen' } };
export default meta;
export const Light: StoryObj<typeof ExponaDrawer> = {};
export const LightRedAccent: StoryObj<typeof ExponaDrawer> = { args: { theme: 'lightAccent' } };
export const Dark: StoryObj<typeof ExponaDrawer> = { args: { theme: 'dark' } };
export const Darker: StoryObj<typeof ExponaDrawer> = { args: { theme: 'darker' } };
export const Mobile: StoryObj<typeof ExponaDrawer> = { args: { compact: true }, decorators: [(S) => <div style={{ maxWidth: 390 }}><S /></div>] };
