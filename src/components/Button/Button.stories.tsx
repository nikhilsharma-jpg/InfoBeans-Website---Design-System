import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonProps } from './Button';

type Args = { variant: 'primary' | 'primaryLight' | 'secondary' | 'tertiary'; icon: 'none' | 'withIcon' | 'iconOnly'; disabled: boolean; children: string };
const make = ({ variant, icon, children, ...rest }: Args & { 'data-force'?: string }) => {
  // primaryLight has no icon in Figma; tertiary has no icon-only version
  const mode = variant === 'primaryLight' ? 'none' : variant === 'tertiary' && icon === 'iconOnly' ? 'none' : icon;
  const props = { ...rest, variant, ...(mode === 'withIcon' && { withIcon: true }), ...(mode === 'iconOnly' && { iconOnly: true, 'aria-label': children }) } as ButtonProps;
  return <Button {...props}>{children}</Button>;
};

const meta: Meta<Args> = {
  title: 'Primitives/Button',
  parameters: { docs: { description: { component: 'Figma "Button" (node 11597:17137). Props: `variant`, `withIcon`, `iconOnly`. Only combinations drawn in Figma type-check.\n\n```tsx\n<Button variant="secondary" withIcon>WOW Podcast</Button>\n<Button iconOnly aria-label="Next" />\n```' } } },
  argTypes: { variant: { control: 'select', options: ['primary', 'primaryLight', 'secondary', 'tertiary'] }, icon: { control: 'inline-radio', options: ['none', 'withIcon', 'iconOnly'] } },
  args: { variant: 'primary', icon: 'none', disabled: false, children: 'WOW Podcast' },
  render: make,
};
export default meta;
type Story = StoryObj<Args>;
export const Playground: Story = {};
export const AllVariantsAndStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 24, alignItems: 'center' }}>
      {([['primary', 'none'], ['primaryLight', 'none'], ['secondary', 'none'], ['tertiary', 'none'], ['primary', 'withIcon'], ['secondary', 'withIcon'], ['tertiary', 'withIcon'], ['primary', 'iconOnly'], ['secondary', 'iconOnly']] as const).flatMap(([variant, icon]) =>
        ['default', 'hover', 'pressed', 'disabled'].map((state) => (
          <div key={variant + icon + state}>{make({ variant, icon, children: 'WOW Podcast', disabled: state === 'disabled', 'data-force': state })}</div>
        )))}
    </div>
  ),
};
