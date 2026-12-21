import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageStack } from './ImageStack';
const pic = <div style={{ background: 'linear-gradient(135deg,#a7a7b0,#676775)', width: '100%', height: '100%', minHeight: 200 }} />;
const meta: Meta<typeof ImageStack> = { title: 'Foundation/ImageStack', component: ImageStack, args: { children: pic } };
export default meta;
export const Default: StoryObj<typeof ImageStack> = {};
