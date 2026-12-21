import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { DecisionPoint } from './DecisionPoint';
const meta: Meta<typeof DecisionPoint> = { title: 'CaseStudy/DecisionPoint', component: DecisionPoint, args: { description: 'Teams invest in ServiceNow with the right intent, but things get harder than they should. We focus on understanding what’s there, fixing what matters, and making it work better.', action: <Button withIcon>Let’s talk</Button>, person: { name: 'Dheeraj Deode', role: 'Director, ServiceNow at InfoBeans', linkedinHref: '#' } }, parameters: { layout: 'fullscreen' } };
export default meta;
export const NoPortrait: StoryObj<typeof DecisionPoint> = {};
export const Portrait: StoryObj<typeof DecisionPoint> = { args: { portrait: <div style={{ margin: 'auto auto 0', width: 260, height: '90%', background: '#373742' }} /> } };
