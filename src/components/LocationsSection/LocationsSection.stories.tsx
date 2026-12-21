import type { Meta, StoryObj } from '@storybook/react-vite';
import { LocationsSection } from './LocationsSection';
const globe = <div style={{ width: '80%', aspectRatio: '1', borderRadius: '50%', border: '1px dashed #bf8208', display: 'grid', placeItems: 'center', fontSize: 13 }}>globe slot</div>;
const names = ['Indore, India (HQ)', 'Pune, India', 'Bangalore, India', 'Chennai, India', 'Frankfurt, Germany', 'Silicon Valley - SF'];
const meta: Meta<typeof LocationsSection> = { title: 'Sections/LocationsSection', component: LocationsSection, parameters: { layout: 'fullscreen' }, args: { media: globe, locations: names.map((name) => ({ name })) } };
export default meta;
export const Default: StoryObj<typeof LocationsSection> = {};
export const WithDetails: StoryObj<typeof LocationsSection> = { args: { locations: names.map((name) => ({ name, details: 'Address goes here' })) } };
