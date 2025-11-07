import { Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchHistoryItem } from '@shared/schema';

interface SearchHistoryProps {
  items: SearchHistoryItem[];
  onItemClick: (item: SearchHistoryItem) => void;
  onClear: () => void;
}

export default function SearchHistory({ items, onItemClick, onClear }: SearchHistoryProps) {
  if (items.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Recherches récentes</span>
        </div>
        <Button
          data-testid="button-clear-history"
          onClick={onClear}
          variant="ghost"
          size="sm"
          className="text-xs sm:text-sm"
        >
          Effacer
        </Button>
      </div>
      <div className="space-y-2">
        {items.slice(0, 5).map((item, index) => (
          <button
            key={index}
            data-testid={`button-history-${index}`}
            onClick={() => onItemClick(item)}
            className="w-full text-left px-3 sm:px-4 py-2 rounded-md hover-elevate active-elevate-2 backdrop-blur-sm bg-card/80 border border-card-border flex items-center justify-between transition-all"
          >
            <span className="text-sm truncate flex-1">{item.word}</span>
            <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
              {item.direction === 'FR_RU' ? '🇫🇷 → 🇷🇺' : '🇷🇺 → 🇫🇷'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
