import type { Meta, StoryObj } from '@storybook/react-vite';
import tokens from './tokens/tokens.json';

const meta: Meta = { title: 'Foundations/Tokens', tags: ['!autodocs'], parameters: { controls: { disable: true } } };
export default meta;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12 } as const;
const Swatch = ({ name, value }: { name: string; value: string }) => (
  <div className="type-caption-medium"><div style={{ height: 48, background: `var(${value})`, border: '1px solid var(--border-tertiary)' }} /><b>{name}</b><br /><code>{value}</code></div>
);
export const Colours: StoryObj = {
  render: () => (
    <>
      <h2 className="type-title-large">Primitive</h2>
      <div style={grid}>{Object.entries(tokens.prim).flatMap(([g, o]) => Object.keys(o).map((k) => <Swatch key={g + k} name={`${g}/${k}`} value={`--color-${g}-${k}`} />))}</div>
      <h2 className="type-title-large">Semantic</h2>
      <div style={grid}>{Object.entries(tokens.sem).flatMap(([g, o]) => Object.keys(o).map((k) => <Swatch key={g + k} name={`${g}/${k}`} value={`--${g}-${k}`} />))}</div>
      <h2 className="type-title-large">Gradients</h2>
      <div style={grid}><Swatch name="gradient/text" value="--gradient-text" /><Swatch name="gradient/bg" value="--gradient-bg" /></div>
    </>
  ),
};
export const Typography: StoryObj = {
  render: () => <>{tokens.type.map((t) => <div key={t.name} style={{ borderBottom: '1px solid var(--border-tertiary)', padding: 8 }}><code className="type-caption-medium">.{t.cls} · {t.fs}/{t.lh} · {t.w}</code><div className={t.cls}>Design at scale</div></div>)}</>,
};
export const Spacing: StoryObj = {
  render: () => <>{tokens.space.filter(Boolean).map((n) => <div key={n} style={{ display: 'flex', gap: 12, alignItems: 'center' }}><code style={{ width: 110 }}>--space-{n}</code><div style={{ width: `var(--space-${n})`, height: 12, background: 'var(--fills-brand)' }} /></div>)}</>,
};
