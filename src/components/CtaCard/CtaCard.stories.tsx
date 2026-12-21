import type { Meta, StoryObj } from '@storybook/react-vite';
import { CtaCard } from './CtaCard';
import { Button } from '../Button/Button';
const meta: Meta<typeof CtaCard> = { title: 'Cards/CtaCard', component: CtaCard, parameters: { layout: 'padded' } };
export default meta;
export const Default: StoryObj<typeof CtaCard> = { args: { title: 'Our Training Centres', children: <p style={{ margin: 0 }}>Hands-on programs across our centres, built with industry mentors.</p>, action: <Button>Explore centres</Button> } };
