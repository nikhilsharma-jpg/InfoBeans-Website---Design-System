import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { ImageStack } from '../ImageStack/ImageStack';
import { SplitFeature } from './SplitFeature';
const pic = <div style={{ background: 'linear-gradient(135deg,#a7a7b0,#676775)', width: '100%', height: '100%', minHeight: 200 }} />;
const meta: Meta<typeof SplitFeature> = { title: 'Foundation/SplitFeature', component: SplitFeature, args: { title: 'Information Technology Excellence Program', accent: '(ITEP)', children: <p>We are empowering education through world-class training and skill development. We have already changed the lives of more than 200 students through the ITEP program.</p>, action: <Button withIcon>Learn more</Button>, media: <ImageStack>{pic}</ImageStack> }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof SplitFeature> = {};
