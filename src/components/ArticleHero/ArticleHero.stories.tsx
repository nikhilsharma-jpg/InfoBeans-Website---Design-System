import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticleHero } from './ArticleHero';
const meta: Meta<typeof ArticleHero> = { title: 'Blog/ArticleHero', component: ArticleHero, args: { title: 'Why Salesforce Teams Trust BeanTrail and the BeanTrail Agent for Complete Field History Confidence' }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ArticleHero> = {};
