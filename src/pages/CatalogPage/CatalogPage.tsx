import { Fragment, useMemo, useState } from 'react';
import { AttachedCard, type AttachedCardProps } from '../../components/molecules/AttachedCard';
import { AlphabetFilter } from '../../components/molecules/AlphabetFilter';
import { DropdownMenu } from '../../components/molecules/DropdownMenu';
import { FilterChip, FilterChipGroup } from '../../components/molecules/FilterChip';
import { ProductCard, type ProductCardProps } from '../../components/molecules/ProductCard';
import { BottomBar } from '../../components/organisms/BottomBar';
import { CatalogGrid } from '../../components/organisms/CatalogGrid';
import { CategoryNav, type CategoryNavItem } from '../../components/organisms/CategoryNav';
import { Footer, type FooterProps } from '../../components/organisms/Footer';
import { Header, type HeaderProps } from '../../components/organisms/Header';
import './CatalogPage.css';

export interface CatalogProduct extends ProductCardProps {
  id: string;
  /** The product type, for the "Type" filter. */
  type: string;
  /** Cards hung under the product: a gift, a recommendation, a bundle. */
  attached?: AttachedCardProps[];
}

export type CatalogSort = 'popular' | 'price-asc' | 'price-desc' | 'rating';

export interface CatalogPageProps {
  title: string;
  products: CatalogProduct[];
  /** The values of the "Type" filter. */
  types: { value: string; label: string }[];
  categories: CategoryNavItem[];
  currentCategory?: string;
  header: HeaderProps;
  footer: FooterProps;
  /** Products shown at first and added by each "Load more". */
  pageSize?: number;
}

const LATIN = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '123'];

const sortLabels: Record<CatalogSort, string> = {
  popular: 'Popular first',
  'price-asc': 'Cheaper first',
  'price-desc': 'More expensive first',
  rating: 'Best rated first',
};

const keyOf = (title: string) => {
  const first = title.trim().charAt(0).toUpperCase();

  return /\d/.test(first) ? '123' : first;
};

/** A catalog section: the page frame, the filters and the product columns with "Load more". */
export function CatalogPage({
  title,
  products,
  types,
  categories,
  currentCategory,
  header,
  footer,
  pageSize = 8,
}: CatalogPageProps) {
  const [letter, setLetter] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [onSale, setOnSale] = useState(false);
  const [sort, setSort] = useState<CatalogSort>('popular');
  const [shown, setShown] = useState(pageSize);
  const [panel, setPanel] = useState<string | null>(null);

  const available = useMemo(() => [...new Set(products.map((p) => keyOf(p.title)))], [products]);

  const results = useMemo(() => {
    const filtered = products.filter(
      (p) =>
        (letter === null || keyOf(p.title) === letter) &&
        (type === null || p.type === type) &&
        (!onSale || p.oldPrice !== undefined),
    );
    const sorted = [...filtered];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    return sorted;
  }, [products, letter, type, onSale, sort]);

  // A new filter starts the list again from the first page.
  const refilter = <T,>(set: (value: T) => void) => (value: T) => {
    set(value);
    setShown(pageSize);
  };

  const typeLabel = types.find((t) => t.value === type)?.label;
  const visible = results.slice(0, shown);

  return (
    <div className="ds-page">
      <Header {...header} />
      <CategoryNav items={categories} current={currentCategory} />

      <main className="ds-page__main">
        <h1 className="ds-page__title">{title}</h1>

        <AlphabetFilter
          label={`${title} by first letter`}
          rows={[LATIN]}
          available={available}
          value={letter}
          onChange={refilter(setLetter)}
        />

        <FilterChipGroup label="Filters" className="ds-page__filters">
          <DropdownMenu
            items={[{ id: 'all', label: 'All types' }, ...types.map((t) => ({ id: t.value, label: t.label }))]}
            onSelect={(id) => refilter(setType)(id === 'all' ? null : id)}
            renderTrigger={(props) => (
              <FilterChip {...props} hasMenu size="large" selected={type !== null}>
                {typeLabel ? `Type: ${typeLabel}` : 'Type'}
              </FilterChip>
            )}
          />
          <FilterChip size="large" icon="percent" selected={onSale} onClick={() => refilter(setOnSale)(!onSale)}>
            On sale
          </FilterChip>
          <DropdownMenu
            items={(Object.keys(sortLabels) as CatalogSort[]).map((id) => ({ id, label: sortLabels[id] }))}
            onSelect={(id) => refilter(setSort)(id as CatalogSort)}
            renderTrigger={(props) => (
              <FilterChip {...props} hasMenu size="large" selected={sort !== 'popular'}>
                {sortLabels[sort]}
              </FilterChip>
            )}
          />
        </FilterChipGroup>

        <p role="status" className="ds-visually-hidden">
          {results.length === 1 ? '1 product' : `${results.length} products`}
        </p>

        {results.length === 0 ? (
          <div className="ds-page__empty">
            <p>No products match these filters.</p>
            <button
              type="button"
              className="ds-page__reset"
              onClick={() => {
                setLetter(null);
                setType(null);
                setOnSale(false);
                setShown(pageSize);
              }}
            >
              Clear the filters
            </button>
          </div>
        ) : (
          <CatalogGrid label={title} onLoadMore={shown < results.length ? () => setShown((s) => s + pageSize) : undefined}>
            {visible.map(({ id, type: _type, attached = [], ...card }) => (
              <Fragment key={id}>
                <ProductCard {...card} headingLevel={2} />
                {attached.map((a, i) => (
                  <AttachedCard key={i} {...a} />
                ))}
              </Fragment>
            ))}
          </CatalogGrid>
        )}
      </main>

      <Footer {...footer} />
      <BottomBar
        items={[
          { id: 'viewed', label: 'Viewed', icon: 'eye', count: 15, expanded: panel === 'viewed' },
          { id: 'favorites', label: 'Favorites', icon: 'heart', count: 5, expanded: panel === 'favorites' },
          { id: 'help', label: 'Online help', icon: 'message' },
        ]}
        onItemClick={(id) => setPanel((current) => (current === id || id === 'help' ? null : id))}
        onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
}
