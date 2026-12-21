import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { KeyFeatures } from './KeyFeatures';
const meta: Meta<typeof KeyFeatures> = { title: 'Product/KeyFeatures', component: KeyFeatures, args: { title: 'Why choose Stanza', features: ['Integration with any document management platform', 'Document editing and comment tracking combined', 'Completely configurable, with flexible permissions, roles, and visibility controls', 'Enhanced ballot management – weighted balloting', 'Centralized committee and member management', 'Remotely accessible from anywhere in the world'], action: <Button withIcon>Learn more about Stanza</Button> }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof KeyFeatures> = {};
