import { useState } from 'react';
import { Button } from './components/atoms/Button';
import { Icon } from './components/atoms/Icon';
import { Logo } from './components/atoms/Logo';
import { Text } from './components/atoms/Text';

/** A small product screen built only from system components. */
export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div data-theme={theme} className="app">
      <Logo size="large" />
      <Text variant="h1">Autumn sale</Text>
      <Text tone="secondary">Games, films and music up to 30% off.</Text>
      <div className="app__row">
        <Button variant="primary" icon={<Icon name="cart" size="small" />}>
          Add to cart
        </Button>
        <Button variant="secondary" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch theme
        </Button>
        <Button variant="ghost">Cancel</Button>
      </div>
    </div>
  );
}
