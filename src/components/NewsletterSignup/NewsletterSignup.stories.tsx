import type { Meta, StoryObj } from '@storybook/react-vite';
import { NewsletterSignup } from './NewsletterSignup';
const meta: Meta<typeof NewsletterSignup> = { title: 'Forms/NewsletterSignup', component: NewsletterSignup, argTypes: { status: { control: 'inline-radio', options: ['default', 'error', 'subscribed'] } }, decorators: [(S) => <div style={{ padding: 24, background: 'var(--fills-primary)' }}><S /></div>] };
export default meta;
type Story = StoryObj<typeof NewsletterSignup>;
export const Default: Story = {};
export const Error: Story = { args: { status: 'error' } };
export const Subscribed: Story = { args: { status: 'subscribed' } };
