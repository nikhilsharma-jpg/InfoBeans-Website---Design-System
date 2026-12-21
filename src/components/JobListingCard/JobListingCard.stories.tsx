import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobListingCard } from './JobListingCard';
const meta: Meta<typeof JobListingCard> = { title: 'Cards/JobListingCard', component: JobListingCard, args: { href: '#', title: 'Engineering Manager, Products', location: 'Indore, Madhya Pradesh', tags: ['5+ Years', 'Full Time'] }, argTypes: { variant: { control: 'inline-radio', options: ['default', 'compact'] } } };
export default meta;
export const Default: StoryObj<typeof JobListingCard> = {};
export const Compact: StoryObj<typeof JobListingCard> = { args: { variant: 'compact' } };
