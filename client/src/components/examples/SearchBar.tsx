import { useState } from 'react';
import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const [value, setValue] = useState('');
  const [direction, setDirection] = useState<'FR_RU' | 'RU_FR'>('FR_RU');

  return (
    <div className="p-8 bg-background min-h-screen">
      <SearchBar
        value={value}
        onChange={setValue}
        onSearch={() => console.log('Search:', value)}
        direction={direction}
        onDirectionToggle={() => setDirection(d => d === 'FR_RU' ? 'RU_FR' : 'FR_RU')}
      />
    </div>
  );
}
