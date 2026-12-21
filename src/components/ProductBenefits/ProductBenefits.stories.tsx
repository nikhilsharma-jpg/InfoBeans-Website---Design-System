import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProductBenefits } from './ProductBenefits';
const meta: Meta<typeof ProductBenefits> = { title: 'Product/ProductBenefits', component: ProductBenefits, args: { title: 'Save money on ServiceNow storage', cards: { summary: 'Spacewarp is an easy-to-configure, rule-based tool that drastically cuts down on your ServiceNow storage.', metrics: [{ label: 'Storage cost cut', value: '~ 85%' }, { label: 'Search performance', value: '+30%' }] } }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ProductBenefits> = {};
