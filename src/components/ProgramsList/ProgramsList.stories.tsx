import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgramsList } from './ProgramsList';
const pic = <div style={{ background: 'linear-gradient(135deg,#a7a7b0,#676775)', width: '100%', height: '100%', minHeight: 200 }} />;
const meta: Meta<typeof ProgramsList> = { title: 'Foundation/ProgramsList', component: ProgramsList, args: { items: ['Computer software programming: Java, HTML, CSS, Database, JavaScript, MERN (Node.js, MongoDB, React JS, Rest APIs) and live projects.', 'Advanced computer skills: Word, Excel, PowerPoint', 'English language skills: Vocabulary, conversation, phonetics and functional grammar', 'Soft skills: Interview prep and resume building'], image: pic }, parameters: { layout: 'fullscreen' } };
export default meta;
export const Default: StoryObj<typeof ProgramsList> = {};
