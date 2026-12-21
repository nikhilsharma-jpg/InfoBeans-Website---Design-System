import type { Meta, StoryObj } from '@storybook/react-vite';
import { CapabilitiesAccordion } from './CapabilitiesAccordion';
const badge = <div style={{ width: '100%', maxWidth: 160, aspectRatio: '1', border: '1px dashed #bf8208', display: 'grid', placeItems: 'center', fontSize: 12 }}>badge</div>;
const meta: Meta<typeof CapabilitiesAccordion> = { title: 'Sections/CapabilitiesAccordion', component: CapabilitiesAccordion, parameters: { layout: 'fullscreen' }, args: { items: ['Security & Compliance', 'Delivery Governance', 'Team Stability', 'Platform Maturity'].map((title) => ({ title, badge, description: 'We help large teams move faster without losing control, from early assessment to rollout, with clear priorities, reusable patterns, and delivery discipline.' })) } };
export default meta;
export const FirstOpen: StoryObj<typeof CapabilitiesAccordion> = {};
export const ThirdOpen: StoryObj<typeof CapabilitiesAccordion> = { args: { defaultOpen: 2 } };
