import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticleBody } from './ArticleBody';
const meta: Meta<typeof ArticleBody> = { title: 'Blog/ArticleBody', component: ArticleBody, args: { children: <><h2>A moment that tests your data</h2><p>When questions arise, teams need more than the current value of a field.</p><h2>Always Know the Story Behind Your Data</h2><p>Audit readiness should not begin when an audit does.</p><ul><li>Giving a complete and defensible answer</li></ul></> } };
export default meta;
export const Default: StoryObj<typeof ArticleBody> = {};
