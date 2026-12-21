import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContactHero } from './ContactHero';
const meta: Meta<typeof ContactHero> = { title: 'Sections/ContactHero', component: ContactHero, parameters: { layout: 'fullscreen' }, args: {
  title: <>Start the conversation <em>your way.</em></>,
  description: 'Ask a question, choose a path, or share what you’re trying to solve. We’ll help connect you with the right team.',
  jumpHref: '#locations',
  paths: [
    { title: 'Offerings', description: 'Learn about our services and solutions.', href: '#' },
    { title: 'Career', description: 'Explore opportunities to work with us.', href: '#' },
    { title: 'Investor Enquiry', description: 'Connect for investment and partnership discussions.', href: '#' },
    { title: 'Community Work', description: 'Learn about our CSR and social impact initiatives.', href: '#' },
  ],
} };
export default meta;
export const Default: StoryObj<typeof ContactHero> = {};
