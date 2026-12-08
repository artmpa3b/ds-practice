import { useState, type ReactNode } from 'react';
import { BottomBar } from '../../components/organisms/BottomBar';
import { CategoryNav, type CategoryNavItem } from '../../components/organisms/CategoryNav';
import { Footer, type FooterProps } from '../../components/organisms/Footer';
import { Header, type HeaderProps } from '../../components/organisms/Header';
import './PageLayout.css';

export interface PageLayoutProps {
  header: HeaderProps;
  categories: CategoryNavItem[];
  currentCategory?: string;
  footer: FooterProps;
  /** The content of the page. It goes in `main`, on the page grid. */
  children: ReactNode;
}

/** The frame every store page shares: header, category bar, footer and the sticky bottom bar. */
export function PageLayout({ header, categories, currentCategory, footer, children }: PageLayoutProps) {
  const [panel, setPanel] = useState<string | null>(null);

  return (
    <div className="ds-page">
      <Header {...header} />
      <CategoryNav items={categories} current={currentCategory} />
      <main className="ds-page__main">{children}</main>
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
