import type { CSSProperties, ReactNode } from 'react';
import { Icon, iconNames } from '../components/atoms/Icon';
import { Text } from '../components/atoms/Text';
import './blocks.css';

/** Reads the resolved value of a token in the current theme, so docs never repeat raw values. */
function useTokenValue(token: string) {
  if (typeof window === 'undefined') return '';

  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

function TokenName({ token }: { token: string }) {
  return <code className="fd-token">{token}</code>;
}

export function TokenTable({ children }: { children: ReactNode }) {
  return (
    <table className="fd-table">
      <thead>
        <tr>
          <th>Sample</th>
          <th>Token</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

function Row({ token, sample }: { token: string; sample: ReactNode }) {
  const value = useTokenValue(token);

  return (
    <tr>
      <td>{sample}</td>
      <td>
        <TokenName token={token} />
      </td>
      <td className="fd-value">{value}</td>
    </tr>
  );
}

export function TypeRow({ name }: { name: string }) {
  return <Row token={`--ds-typography-${name}`} sample={<span style={{ font: `var(--ds-typography-${name})` }}>Autumn sale</span>} />;
}

export function SpaceRow({ name }: { name: string }) {
  return <Row token={`--ds-space-${name}`} sample={<span className="fd-space" style={{ width: `var(--ds-space-${name})` }} />} />;
}

export function RadiusRow({ name }: { name: string }) {
  return <Row token={`--ds-radius-${name}`} sample={<span className="fd-box" style={{ borderRadius: `var(--ds-radius-${name})` }} />} />;
}

export function ShadowRow({ name }: { name: string }) {
  return <Row token={`--ds-shadow-elevation-${name}`} sample={<span className="fd-box fd-box--surface" style={{ boxShadow: `var(--ds-shadow-elevation-${name})` }} />} />;
}

export function MotionRow({ token }: { token: string }) {
  const style = { '--fd-motion': `var(${token})` } as CSSProperties;

  return <Row token={token} sample={<span className="fd-motion" style={style} title="Hover to play" />} />;
}

export function IconGrid() {
  return (
    <div className="fd-icons">
      {iconNames.map((name) => (
        <div key={name} className="fd-icons__item">
          <Icon name={name} size="large" />
          <Text variant="caption" tone="secondary">
            {name}
          </Text>
        </div>
      ))}
    </div>
  );
}
