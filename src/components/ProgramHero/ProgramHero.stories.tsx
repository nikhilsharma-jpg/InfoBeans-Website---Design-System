import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { ProgramHero } from './ProgramHero';
const pic = <div style={{ background: 'linear-gradient(135deg,#a7a7b0,#676775)', width: '100%', height: '100%', minHeight: 200 }} />;
const meta: Meta<typeof ProgramHero> = { title: 'Foundation/ProgramHero', component: ProgramHero, args: { title: 'Information Technology Excellence Program', accent: '(ITEP)', children: <><p>ITEP is a one-year intensive training and skill development program for software programming and English language for business.</p><p>Our trainers are highly skilled and motivated.</p></>, action: <Button withIcon>Register now</Button>, image: pic }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ProgramHero> = {};
