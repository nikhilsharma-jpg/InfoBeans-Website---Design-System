import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReadinessCard } from './ReadinessCard';
const meta: Meta<typeof ReadinessCard> = { title: 'Cards/ReadinessCard', component: ReadinessCard, parameters: { layout: 'padded' }, args: { number: '01', title: 'Secure AI-assisted workflows', body: 'AI accelerates audits, research, content review, and design exploration, but data privacy, access control, and human validation stay in place at every step.' } };
export default meta;
export const Default: StoryObj<typeof ReadinessCard> = {};
export const Middle: StoryObj<typeof ReadinessCard> = { args: { variant: 'middle', number: '02', title: 'Governance-friendly design process', body: 'We document decisions, flows, and rationale so product, business, compliance, and engineering teams always understand why.' } };
export const BottomRight: StoryObj<typeof ReadinessCard> = { args: { variant: 'bottomRight', number: '04', title: 'Scalable design systems', body: 'Reusable components, patterns, and tokens keep consistency across modules, products, and future releases.' } };
