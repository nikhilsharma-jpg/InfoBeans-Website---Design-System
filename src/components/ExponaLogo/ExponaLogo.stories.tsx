import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaLogo } from './ExponaLogo';
const meta: Meta<typeof ExponaLogo> = { title: 'Expona/ExponaLogo', component: ExponaLogo, args: { poweredBy: true } };
export default meta;
export const Light: StoryObj<typeof ExponaLogo> = {};
export const Dark: StoryObj<typeof ExponaLogo> = { args: { mode: 'dark' }, decorators: [(S) => <div style={{ background: '#373742', padding: 16 }}><S /></div>] };
