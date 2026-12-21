import type { Meta, StoryObj } from '@storybook/react-vite';
import { LanguageSwitcher } from './LanguageSwitcher';
const meta: Meta<typeof LanguageSwitcher> = { title: 'Expona/LanguageSwitcher', component: LanguageSwitcher, args: { languages: ['EN', 'DU'], value: 'EN', onChange: () => {} } };
export default meta;
export const Closed: StoryObj<typeof LanguageSwitcher> = {};
export const Open: StoryObj<typeof LanguageSwitcher> = { args: { defaultOpen: true } };
