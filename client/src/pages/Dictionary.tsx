import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import TranslationResult from '@/components/TranslationResult';
import SearchHistory from '@/components/SearchHistory';
import { TranslationDirection, SearchHistoryItem, VocabularyWord } from '@shared/schema';
import { vocabularyData } from '@/data/vocabulary';

export default function Dictionary() {
  const [searchValue, setSearchValue] = useState('');
  const [direction, setDirection] = useState<TranslationDirection>('FR_RU');
  const [result, setResult] = useState<VocabularyWord | null>(null);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('searchHistory');
    const savedFavorites = localStorage.getItem('favorites');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  const handleSearch = () => {
    if (!searchValue.trim()) return;

    const foundWord = vocabularyData.find(word => {
      if (direction === 'FR_RU') {
        return word.french.toLowerCase() === searchValue.toLowerCase();
      } else {
        return word.russian.toLowerCase() === searchValue.toLowerCase();
      }
    });

    if (foundWord) {
      setResult(foundWord);
      
      const newHistoryItem: SearchHistoryItem = {
        word: searchValue,
        direction,
        timestamp: Date.now()
      };
      const newHistory = [newHistoryItem, ...history.filter(h => h.word !== searchValue)];
      setHistory(newHistory);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
    } else {
      setResult(null);
    }
  };

  const handleHistoryClick = (item: SearchHistoryItem) => {
    setSearchValue(item.word);
    setDirection(item.direction);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('searchHistory');
  };

  const toggleFavorite = () => {
    if (!result) return;
    
    const newFavorites = favorites.includes(result.id)
      ? favorites.filter(id => id !== result.id)
      : [...favorites, result.id];
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-primary via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Dictionnaire Franco-Russe
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">Recherchez des mots et découvrez leurs traductions</p>
        </div>

        <SearchBar
          value={searchValue}
          onChange={setSearchValue}
          onSearch={handleSearch}
          direction={direction}
          onDirectionToggle={() => setDirection(d => d === 'FR_RU' ? 'RU_FR' : 'FR_RU')}
        />

        <SearchHistory
          items={history}
          onItemClick={handleHistoryClick}
          onClear={handleClearHistory}
        />

        {result && (
          <div className="mt-8 max-w-3xl mx-auto">
            <TranslationResult
              word={result}
              isFavorite={favorites.includes(result.id)}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        )}

        {!result && searchValue && (
          <div className="mt-8 text-center text-muted-foreground">
            <p>Aucun résultat trouvé pour "{searchValue}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
