import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticleList } from './ArticleList';
const meta: Meta<typeof ArticleList> = { title: 'Blog/ArticleList', component: ArticleList, args: { items: [{ category: 'Blog', title: 'Why Salesforce Teams Trust BeanTrail' }, { category: 'Press', title: 'InfoBeans Achieves ISO/IEC 42001:2023 Certification for AI Management Systems' }, { category: 'Event', title: 'InfoBeans at Knowledge 26', where: 'The Venetian, Las Vegas.', when: '05 May to 07 May 2026' }], categories: ['All', 'Blogs', 'Events', 'Press'], category: 'All', pageCount: 6 }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ArticleList> = {};
