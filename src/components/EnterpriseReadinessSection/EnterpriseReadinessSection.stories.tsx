import type { Meta, StoryObj } from '@storybook/react-vite';
import { EnterpriseReadinessSection } from './EnterpriseReadinessSection';
const meta: Meta<typeof EnterpriseReadinessSection> = { title: 'Sections/EnterpriseReadinessSection', component: EnterpriseReadinessSection, parameters: { layout: 'fullscreen' }, args: {
  title: 'Built for the complexity of global enterprises. Proven at scale.',
  items: [
    { number: '01', title: 'Secure AI-assisted workflows', body: 'AI accelerates audits, research, content review, and design exploration, but data privacy, access control, and human validation stay in place.' },
    { number: '02', title: 'Governance-friendly design process', body: 'We document decisions, flows, and rationale so product, business, compliance, and engineering teams always understand why.' },
    { number: '03', title: 'Accuracy & reliability', body: 'Built on trusted data and consistent performance, every workflow runs with precision and confidence.' },
    { number: '04', title: 'Scalable design systems', body: 'Reusable components, patterns, and tokens keep consistency across modules, products, and future releases.' },
  ],
} };
export default meta;
export const Default: StoryObj<typeof EnterpriseReadinessSection> = {};
