import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Text.css';

export type TextVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'body-bold'
  | 'compact'
  | 'compact-bold'
  | 'caption'
  | 'caption-bold';

export type TextTone = 'primary' | 'secondary' | 'disabled' | 'link' | 'danger' | 'success' | 'inherit';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Text style from the type scale. */
  variant?: TextVariant;
  /** Colour by meaning, not by value. `disabled` fails text contrast: use it only inside a disabled control. */
  tone?: TextTone;
  /** HTML element. Defaults to a heading tag for headings and `p` for the rest. */
  as?: ElementType;
  children: ReactNode;
}

const defaultTag: Record<TextVariant, ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  body: 'p',
  'body-bold': 'p',
  compact: 'p',
  'compact-bold': 'p',
  caption: 'span',
  'caption-bold': 'span',
};

/** Every piece of text in the product. The style comes from the type scale, the tag from the meaning. */
export function Text({ variant = 'body', tone = 'primary', as, className, children, ...rest }: TextProps) {
  const Tag = as ?? defaultTag[variant];
  const classes = ['ds-text', `ds-text--${variant}`, `ds-text--tone-${tone}`, className].filter(Boolean).join(' ');

  return (
    <Tag {...rest} className={classes}>
      {children}
    </Tag>
  );
}
