import type { Meta, StoryObj } from '@storybook/react-vite';
import { CityPreview } from './CityPreview';
const meta: Meta<typeof CityPreview> = { title: 'Cards/CityPreview', component: CityPreview, args: { name: 'Mumbai', image: <div style={{ display: 'grid', placeItems: 'center', fontSize: 13, color: '#373742' }}>city art slot</div> } };
export default meta;
export const Collapsed: StoryObj<typeof CityPreview> = {};
export const Expanded: StoryObj<typeof CityPreview> = { args: { expanded: true } };
