import { useState } from 'react';
import { Button } from './components/atoms/Button';

/** A small product screen built only from system components. */
export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div data-theme={theme} className="app">
      <h1>ds-practice</h1>
      <div className="app__row">
        <Button variant="primary">Add to cart</Button>
        <Button variant="secondary" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch theme
        </Button>
        <Button variant="ghost">Cancel</Button>
      </div>
    </div>
  );
}
