import type { Meta, StoryObj } from '@storybook/react-vite';
import { PrivacyConsentPanel } from './PrivacyConsentPanel';
const meta: Meta<typeof PrivacyConsentPanel> = { title: 'Sections/PrivacyConsentPanel', component: PrivacyConsentPanel, args: { privacyHref: '#' } };
export default meta;
export const Default: StoryObj<typeof PrivacyConsentPanel> = {};
