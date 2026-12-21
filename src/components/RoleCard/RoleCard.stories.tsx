import type { Meta, StoryObj } from '@storybook/react-vite';
import { RoleCard } from './RoleCard';
const meta: Meta<typeof RoleCard> = { title: 'Cards/RoleCard', component: RoleCard, args: { department: 'Engineering', title: 'Senior Engineering Manager, Products', meta: 'Full Time, Indore, Madhya Pradesh', experience: 'Experience: 5+ years' } };
export default meta;
export const Default: StoryObj<typeof RoleCard> = {};
export const ShortTitle: StoryObj<typeof RoleCard> = { args: { department: 'Sales', title: 'GTM Intern', meta: 'Full Time, Pune' } };
