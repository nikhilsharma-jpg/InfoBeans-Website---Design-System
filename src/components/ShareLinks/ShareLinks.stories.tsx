import type { Meta, StoryObj } from '@storybook/react-vite';
import { ShareLinks } from './ShareLinks';
const meta: Meta<typeof ShareLinks> = { title: 'Careers/ShareLinks', component: ShareLinks, args: { linkedinHref: '#', facebookHref: '#', xHref: '#', onCopyLink: () => {} } };
export default meta;
export const Default: StoryObj<typeof ShareLinks> = {};
