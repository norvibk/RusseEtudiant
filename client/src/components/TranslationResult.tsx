import { Heart, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { VocabularyWord } from '@shared/schema';
import { useState } from 'react';

interface TranslationResultProps {
  word: VocabularyWord;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function TranslationResult({ word, isFavorite, onToggleFavorite }: TranslationResultProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      setIsPlaying(true);
      const utterance = new SpeechSynthesisUtterance(word.russian);
      utterance.lang = 'ru-RU';
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <Card className="p-6 sm:p-8 relative backdrop-blur-sm bg-card/80 border-2 shadow-xl" data-testid="card-translation-result">
      <Button
        data-testid="button-favorite"
        onClick={onToggleFavorite}
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 transition-transform hover:scale-110"
      >
        <Heart className={`h-5 w-5 transition-all ${isFavorite ? 'fill-destructive text-destructive scale-110' : ''}`} />
      </Button>

      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold break-words" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
            {word.russian}
          </h2>
          <Button
            data-testid="button-speak"
            onClick={handleSpeak}
            variant="outline"
            size="icon"
            disabled={isPlaying}
            className="self-start transition-transform hover:scale-110"
          >
            <Volume2 className={`h-5 w-5 ${isPlaying ? 'animate-pulse' : ''}`} />
          </Button>
        </div>
        <p className="text-xl sm:text-2xl text-muted-foreground">{word.french}</p>
      </div>

      <div className="border-t pt-6 space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Exemple en russe</p>
          <p className="text-base sm:text-lg leading-relaxed" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
            {word.exampleRussian}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Exemple en français</p>
          <p className="text-base sm:text-lg italic leading-relaxed">{word.exampleFrench}</p>
        </div>
      </div>

      <div className="mt-6">
        <span className="inline-block px-4 py-1.5 text-sm font-medium rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary border border-primary/20">
          Niveau {word.level}
        </span>
      </div>
    </Card>
  );
}
