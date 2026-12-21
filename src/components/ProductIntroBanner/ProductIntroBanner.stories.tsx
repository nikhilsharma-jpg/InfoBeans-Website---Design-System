import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { ProductIntroBanner } from './ProductIntroBanner';
const meta: Meta<typeof ProductIntroBanner> = { title: 'Product/ProductIntroBanner', component: ProductIntroBanner, args: { logo: 'spacewarp', headline: '80% lower ServiceNow storage costs. One tool, zero disruption.' }, parameters: { layout: 'fullscreen' } };
export default meta;
export const WithButton: StoryObj<typeof ProductIntroBanner> = { args: { highlight: 'Stay audit-ready, always.', headline: 'Know who changed what, and when.', logo: 'BeanTrail', action: <Button withIcon>See BeanTrail in action</Button> } };
export const WithoutButton: StoryObj<typeof ProductIntroBanner> = {};
