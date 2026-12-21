import type { Meta, StoryObj } from '@storybook/react-vite';
import { AuthorByline } from './AuthorByline';
const meta: Meta<typeof AuthorByline> = { title: 'Blog/AuthorByline', component: AuthorByline, args: { author: 'Denise Cheung', date: 'August 11, 2026', readTime: '5 mins read', share: { onCopyLink: () => {}, linkedinHref: '#', facebookHref: '#', xHref: '#' } } };
export default meta;
export const Default: StoryObj<typeof AuthorByline> = {};
