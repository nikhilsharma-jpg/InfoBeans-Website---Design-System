import type { Meta, StoryObj } from '@storybook/react-vite';
import { BlogFeature, FeaturedBlogs } from './BlogFeature';
const meta: Meta<typeof BlogFeature> = { title: 'Blog/BlogFeature', component: BlogFeature, args: { title: 'You are shipping programs. Can you see the risk?', tags: ['Discovery', 'Architecture', 'Risk Register'] } };
export default meta;
export const Default: StoryObj<typeof BlogFeature> = {};
export const WithSummary: StoryObj<typeof BlogFeature> = { args: { summary: 'AI is accelerating enterprise delivery. Reliability and Assurance Intelligence is the layer keeping it trustworthy.' } };
export const TitleFirst: StoryObj<typeof BlogFeature> = { args: { layout: 'title-first', summary: 'AI is accelerating enterprise delivery.' } };
export const TwoUp: StoryObj<typeof BlogFeature> = { render: () => <FeaturedBlogs items={[{ title: 'You are shipping programs. Can you see the risk?', tags: ['Discovery'] }, { title: 'Why is Growth Hard to Predict for Chemical Manufacturers?', tags: ['Architecture'] }]} /> };
