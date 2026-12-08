import { createContext, useContext, useId, type ReactNode } from 'react';
import { Icon } from '../../atoms/Icon';
import './Accordion.css';

const GroupName = createContext<string | undefined>(undefined);

export interface AccordionProps {
  /** Only one item is open at a time. Opening an item closes the one that was open. */
  exclusive?: boolean;
  className?: string;
  children: ReactNode;
}

/** A list of questions or sections that open in place. */
export function Accordion({ exclusive = false, className, children }: AccordionProps) {
  const name = useId();

  return (
    <div className={['ds-accordion', className].filter(Boolean).join(' ')}>
      <GroupName value={exclusive ? name : undefined}>{children}</GroupName>
    </div>
  );
}

export interface AccordionItemProps {
  title: ReactNode;
  defaultOpen?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  className?: string;
  children: ReactNode;
}

/**
 * One item. It is a native details element: the browser gives the button role, the open state,
 * Enter and Space, and find-in-page opens a closed item that has the match.
 */
export function AccordionItem({ title, defaultOpen = false, 'data-state': dataState, className, children }: AccordionItemProps) {
  const name = useContext(GroupName);

  return (
    <details
      name={name}
      open={defaultOpen}
      className={['ds-accordion__item', className].filter(Boolean).join(' ')}
      data-state={dataState}
    >
      <summary className="ds-accordion__summary">
        <span className="ds-accordion__toggle" aria-hidden="true">
          <Icon name="chevron-right" size="small" />
        </span>
        <span className="ds-accordion__title">{title}</span>
      </summary>
      <div className="ds-accordion__body">{children}</div>
    </details>
  );
}
