import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Heart, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { vocabularyThemes, ThemeCategory } from '@/data/vocabularyThemes';
import { VocabularyWord } from '@shared/schema';

export default function Vocabulary() {
  const [expandedThemes, setExpandedThemes] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<string[]>([]);
  const [playingWord, setPlayingWord] = useState<string | null>(null);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  const toggleTheme = (themeId: string) => {
    const newExpanded = new Set(expandedThemes);
    if (newExpanded.has(themeId)) {
      newExpanded.delete(themeId);
    } else {
      newExpanded.add(themeId);
    }
    setExpandedThemes(newExpanded);
  };

  const toggleFavorite = (wordId: string) => {
    const newFavorites = favorites.includes(wordId)
      ? favorites.filter(id => id !== wordId)
      : [...favorites, wordId];
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const handleSpeak = (word: VocabularyWord) => {
    if ('speechSynthesis' in window) {
      setPlayingWord(word.id);
      const utterance = new SpeechSynthesisUtterance(word.russian);
      utterance.lang = 'ru-RU';
      utterance.onend = () => setPlayingWord(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-primary via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Arbre de Vocabulaire
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Explorez le vocabulaire organisé par thèmes
          </p>
        </div>

        <div className="space-y-3">
          {vocabularyThemes.map((theme: ThemeCategory) => (
            <Card
              key={theme.id}
              className="backdrop-blur-sm bg-card/80 border-2 overflow-hidden"
            >
              <button
                data-testid={`button-theme-${theme.id}`}
                onClick={() => toggleTheme(theme.id)}
                className="w-full px-4 sm:px-6 py-4 flex items-center justify-between hover-elevate active-elevate-2 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{theme.icon}</span>
                  <div className="text-left">
                    <h3 className="font-semibold text-base sm:text-lg">{theme.name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {theme.words.length} mot{theme.words.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                {expandedThemes.has(theme.id) ? (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                )}
              </button>

              {expandedThemes.has(theme.id) && (
                <div className="border-t px-4 sm:px-6 py-4 space-y-3 bg-background/40">
                  {theme.words.map((word: VocabularyWord) => (
                    <div
                      key={word.id}
                      data-testid={`word-${word.id}`}
                      className="p-4 rounded-lg bg-background/60 backdrop-blur-sm border border-border hover-elevate transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4
                              className="text-xl sm:text-2xl font-semibold break-words"
                              style={{ fontFamily: 'Noto Sans, sans-serif' }}
                            >
                              {word.russian}
                            </h4>
                            <Button
                              data-testid={`button-speak-${word.id}`}
                              onClick={() => handleSpeak(word)}
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 flex-shrink-0"
                            >
                              <Volume2 className={`h-4 w-4 ${playingWord === word.id ? 'animate-pulse' : ''}`} />
                            </Button>
                          </div>
                          <p className="text-base sm:text-lg text-muted-foreground mb-2">
                            {word.french}
                          </p>
                          <span className="inline-block px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                            {word.level}
                          </span>
                        </div>
                        <Button
                          data-testid={`button-favorite-${word.id}`}
                          onClick={() => toggleFavorite(word.id)}
                          variant="ghost"
                          size="icon"
                          className="self-start"
                        >
                          <Heart
                            className={`h-5 w-5 transition-all ${
                              favorites.includes(word.id)
                                ? 'fill-destructive text-destructive'
                                : ''
                            }`}
                          />
                        </Button>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Exemple en russe</p>
                          <p className="leading-relaxed" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
                            {word.exampleRussian}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Exemple en français</p>
                          <p className="italic leading-relaxed">{word.exampleFrench}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
