import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchInput } from './SearchInput';
const meta: Meta<typeof SearchInput> = { title: 'Forms/SearchInput', component: SearchInput, args: { placeholder: 'Search True Stories' } };
export default meta;
export const Default: StoryObj<typeof SearchInput> = {};
