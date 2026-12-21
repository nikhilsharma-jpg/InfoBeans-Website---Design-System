import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobDescription } from './JobDescription';
const meta: Meta<typeof JobDescription> = { title: 'Careers/JobDescription', component: JobDescription, args: { sections: [
  { heading: 'About the Role', text: 'We are looking for a Senior Software Engineer to join our AI Platform team.' },
  { heading: 'What You\'ll Do', items: ['Design and implement scalable microservices using Node.js, Python, and Go.', 'Optimize LLM inference pipelines for latency and cost-efficiency.'] },
  { heading: 'Nice to Have', items: ['Experience with ServiceNow ITSM or CSM platforms.'] },
] } };
export default meta;
export const Default: StoryObj<typeof JobDescription> = {};
