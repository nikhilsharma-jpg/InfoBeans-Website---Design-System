import type { Meta, StoryObj } from '@storybook/react-vite';
import { FlipCard } from './FlipCard';
const meta: Meta<typeof FlipCard> = { title: 'Cards/FlipCard', component: FlipCard, args: {
  front: <div style={{ width: 180, height: 180, border: '1px dashed #bf8208', display: 'grid', placeItems: 'center', fontSize: 13 }}>badge slot</div>,
  back: <div style={{ background: '#676775', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 13 }}>photo slot</div>,
} };
export default meta;
export const Flippable: StoryObj<typeof FlipCard> = {};
export const FrontOnly: StoryObj<typeof FlipCard> = { args: { back: undefined } };
