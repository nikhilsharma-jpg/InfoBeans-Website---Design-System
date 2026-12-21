import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, icons, type IconName } from './Icon';
const meta: Meta<typeof Icon> = { title: 'Primitives/Icon', component: Icon, args: { name: 'arrowRight', size: 24 }, argTypes: { name: { control: 'select', options: Object.keys(icons) } } };
export default meta;
export const Single: StoryObj<typeof Icon> = {};
export const All: StoryObj<typeof Icon> = { render: (a) => <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>{(Object.keys(icons) as IconName[]).map((n) => <figure key={n} className="type-caption-medium" style={{ margin: 0, textAlign: 'center' }}><Icon size={a.size} name={n} /><figcaption>{n}</figcaption></figure>)}</div> };
