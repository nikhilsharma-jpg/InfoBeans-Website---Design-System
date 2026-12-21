import type { Meta, StoryObj } from '@storybook/react-vite';
import { IndustrySolutionCard } from '../IndustrySolutionCard/IndustrySolutionCard';
import { IndustrySolutionsSection } from './IndustrySolutionsSection';
const meta: Meta<typeof IndustrySolutionsSection> = { title: 'Sections/IndustrySolutionsSection', component: IndustrySolutionsSection, parameters: { layout: 'fullscreen' }, args: {
  title: 'Agents that work inside your SAP processes.',
  children: <>
    <IndustrySolutionCard title="Manufacturing" tag="S/4HANA · Asset Management"><strong>Maintenance Planning</strong> predicts failures and raises work orders before they become breakdowns; <strong>Quality Deviation</strong> triages non-conformances as they surface. Resulting in less unplanned downtime.</IndustrySolutionCard>
    <IndustrySolutionCard title="Life sciences" tag="S/4HANA · Batch Management"><strong>Batch Release</strong> checks batch records and flags deviations; <strong>GxP Document</strong> reviews SOPs and CAPAs against regulatory requirements. Resulting in faster batch release.</IndustrySolutionCard>
    <IndustrySolutionCard title="Insurance" tag="SAP FS-CD"><strong>Premium Collections</strong> chases and reconciles; <strong>Claims Payment</strong> checks and releases payouts. Resulting in lower days sales outstanding.</IndustrySolutionCard>
  </>,
} };
export default meta;
export const Default: StoryObj<typeof IndustrySolutionsSection> = {};
