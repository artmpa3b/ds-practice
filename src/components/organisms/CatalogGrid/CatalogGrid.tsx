import { Children, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import './CatalogGrid.css';

export interface CatalogGridProps {
  /** Names the list for screen readers, for example "Games". */
  label: string;
  /**
   * One child is one entry. To keep attached cards with their product, pass them together in a
   * fragment: the fragment stays in one column with the column gap between its cards.
   */
  children: ReactNode;
  /** A column is never narrower than this, in pixels. */
  minColumnWidth?: number;
  maxColumns?: number;
  /** Shows the "Load more" button over a fade at the end of the list. */
  onLoadMore?: () => void;
  loadMoreLabel?: string;
  /** The next page is loading. The button shows a spinner and blocks repeat clicks. */
  loading?: boolean;
  className?: string;
}

/** The gap in pixels, read once from the token so the column count matches the CSS. */
const gapOf = (element: HTMLElement) => parseFloat(getComputedStyle(element).columnGap) || 0;

/**
 * Product cards in columns of different heights, as in the catalog mockups. Entry n goes to
 * column n mod count, so the entries run along the rows and a card never jumps to another column
 * when the one above it opens its drawer. The number of columns follows the width. The page order
 * goes down each column; each entry tells screen readers its place in the whole list.
 */
export function CatalogGrid({
  label,
  children,
  minColumnWidth = 220,
  maxColumns = 4,
  onLoadMore,
  loadMoreLabel = 'Load more',
  loading = false,
  className,
}: CatalogGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(1);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const measure = () => {
      const gap = gapOf(element);
      const fit = Math.floor((element.clientWidth + gap) / (minColumnWidth + gap));
      setCount(Math.max(1, Math.min(maxColumns, fit)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
  }, [minColumnWidth, maxColumns]);

  const entries = Children.toArray(children);
  const columns = Array.from({ length: count }, (_, column) =>
    entries.map((entry, index) => ({ entry, index })).filter(({ index }) => index % count === column),
  );

  return (
    <div className={['ds-catalog', onLoadMore && 'ds-catalog--more', className].filter(Boolean).join(' ')}>
      <div ref={ref} className="ds-catalog__columns" role="list" aria-label={label}>
        {columns.map((column, c) => (
          <div key={c} className="ds-catalog__column" role="presentation">
            {column.map(({ entry, index }) => (
              <div
                key={index}
                className="ds-catalog__entry"
                role="listitem"
                aria-posinset={index + 1}
                aria-setsize={entries.length}
              >
                {entry}
              </div>
            ))}
          </div>
        ))}
      </div>
      {onLoadMore && (
        <div className="ds-catalog__more">
          <Button variant="primary" size="small" icon={<Icon name="plus" size="small" />} loading={loading} onClick={onLoadMore}>
            {loadMoreLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
