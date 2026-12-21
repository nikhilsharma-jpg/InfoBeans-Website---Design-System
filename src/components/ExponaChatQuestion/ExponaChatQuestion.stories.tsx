import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExponaChatQuestion } from './ExponaChatQuestion';
const meta: Meta<typeof ExponaChatQuestion> = { title: 'Expona/ExponaChatQuestion', component: ExponaChatQuestion, args: { text: 'Tell me about your ServiceNow capabilities', time: '10:45 AM', onSend: () => {} }, decorators: [(S) => <div style={{ background: '#373742', padding: 16 }}><S /></div>] };
export default meta;
export const Sent: StoryObj<typeof ExponaChatQuestion> = {};
export const Typing: StoryObj<typeof ExponaChatQuestion> = { args: { state: 'typing' } };
