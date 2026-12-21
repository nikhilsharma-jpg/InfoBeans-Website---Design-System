import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticleRow } from './ArticleRow';
const meta: Meta<typeof ArticleRow> = { title: 'Blog/ArticleRow', component: ArticleRow, args: { category: 'Blog', title: 'Why Salesforce Teams Trust BeanTrail and the BeanTrail Agent for Complete Field History Confidence' } };
export default meta;
export const Blog: StoryObj<typeof ArticleRow> = {};
export const Event: StoryObj<typeof ArticleRow> = { args: { category: 'Event', title: 'InfoBeans at Knowledge 26', where: 'The Venetian, Las Vegas.', when: '05 May to 07 May 2026' } };
