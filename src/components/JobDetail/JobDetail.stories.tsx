import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { JobApplicationForm } from '../JobApplicationForm/JobApplicationForm';
import { JobDescription } from '../JobDescription/JobDescription';
import { ShareLinks } from '../ShareLinks/ShareLinks';
import { JobDetail } from './JobDetail';
const overview = <>
  <JobDescription sections={[
    { heading: 'About the Role', text: 'We are looking for a Senior Software Engineer to join our AI Platform team.' },
    { heading: 'What You\'ll Do', items: ['Design and implement scalable microservices using Node.js, Python, and Go.', 'Optimize LLM inference pipelines for latency and cost-efficiency.'] },
  ]} />
  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 24, marginTop: 48 }}><Button withIcon>Apply now</Button><ShareLinks linkedinHref="#" facebookHref="#" xHref="#" onCopyLink={() => {}} /></div>
</>;
const meta: Meta<typeof JobDetail> = { title: 'Careers/JobDetail', component: JobDetail, parameters: { layout: 'fullscreen' }, args: {
  info: [{ label: 'Location', value: 'Remote' }, { label: 'Employment Type', value: 'Full time' }, { label: 'Location Type', value: 'Remote' }, { label: 'Department', value: 'Customer Experience' }, { label: 'Compensation', value: '$75K – $90K' }],
  overview,
  application: <JobApplicationForm layout="columns" privacyHref="#" onSubmit={(e) => e.preventDefault()} />,
} };
export default meta;
export const Overview: StoryObj<typeof JobDetail> = {};
export const Application: StoryObj<typeof JobDetail> = { args: { tab: 'application' } };
