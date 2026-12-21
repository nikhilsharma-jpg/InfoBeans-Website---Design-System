import type { Meta, StoryObj } from '@storybook/react-vite';
import { FindingCard } from './FindingCard';
const meta: Meta<typeof FindingCard> = { title: 'CaseStudy/FindingCard', component: FindingCard, args: { title: 'ServiceNow Experience Audit', points: ['Reviewed the existing HRSD portal, dashboard, request flows, and knowledge journeys', 'Identified where users were switching channels, losing context, or relying on support'], outcome: 'We found fragmented entry points and inconsistent interaction patterns.' } };
export default meta;
export const Default: StoryObj<typeof FindingCard> = {};
