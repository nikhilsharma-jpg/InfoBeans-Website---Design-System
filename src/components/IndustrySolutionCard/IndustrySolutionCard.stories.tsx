import type { Meta, StoryObj } from '@storybook/react-vite';
import { IndustrySolutionCard } from './IndustrySolutionCard';
const meta: Meta<typeof IndustrySolutionCard> = { title: 'Cards/IndustrySolutionCard', component: IndustrySolutionCard, args: { title: 'Manufacturing', tag: 'S/4HANA · Asset Management', children: <><strong>Maintenance Planning</strong> predicts failures and raises work orders before they become breakdowns; <strong>Quality Deviation</strong> triages non-conformances as they surface. Resulting in less unplanned downtime.</> } };
export default meta;
export const Default: StoryObj<typeof IndustrySolutionCard> = {};
export const WithoutTag: StoryObj<typeof IndustrySolutionCard> = { args: { tag: undefined } };
