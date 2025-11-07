import { Search, ArrowLeftRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TranslationDirection } from '@shared/schema';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  direction: TranslationDirection;
  onDirectionToggle: () => void;
}

export default function SearchBar({ value, onChange, onSearch, direction, onDirectionToggle }: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            data-testid="input-search"
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={direction === 'FR_RU' ? 'Rechercher en français...' : 'Искать на русском...'}
            className="pl-12 h-14 text-lg"
          />
        </div>
        <Button
          data-testid="button-direction-toggle"
          onClick={onDirectionToggle}
          variant="outline"
          size="icon"
          className="h-14 w-14"
        >
          <ArrowLeftRight className="h-5 w-5" />
        </Button>
        <Button
          data-testid="button-search"
          onClick={onSearch}
          className="h-14 px-8"
        >
          Rechercher
        </Button>
      </div>
      <div className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground">
        <span className={direction === 'FR_RU' ? 'font-semibold text-foreground' : ''}>🇫🇷 Français</span>
        <span>→</span>
        <span className={direction === 'RU_FR' ? 'font-semibold text-foreground' : ''}>🇷🇺 Русский</span>
      </div>
    </div>
  );
}
