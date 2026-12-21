import type { Meta, StoryObj } from '@storybook/react-vite';
import { BenefitsCardPair } from './BenefitsCardPair';
const SPACEWARP = 'Spacewarp is an easy-to-configure, rule-based tool that drastically cuts down on your ServiceNow storage. It offloads the data from the ServiceNow server to its preferred storage, saving money and time.';
const meta: Meta<typeof BenefitsCardPair> = { title: 'Product/BenefitsCardPair', component: BenefitsCardPair, args: { summary: SPACEWARP, description: 'Leaner databases return queries faster, improvements start the moment your initial offload completes.', metrics: [{ label: 'Storage cost cut', value: '~ 85%' }, { label: 'Search performance', value: '+30%' }, { label: 'Typical ROI', value: '< 10 mo' }] }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof BenefitsCardPair> = {};
