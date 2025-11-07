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
    <Card className="p-8 relative" data-testid="card-translation-result">
      <Button
        data-testid="button-favorite"
        onClick={onToggleFavorite}
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4"
      >
        <Heart className={`h-5 w-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-4 mb-2">
          <h2 className="text-4xl font-semibold" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
            {word.russian}
          </h2>
          <Button
            data-testid="button-speak"
            onClick={handleSpeak}
            variant="outline"
            size="icon"
            disabled={isPlaying}
          >
            <Volume2 className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-2xl text-muted-foreground">{word.french}</p>
      </div>

      <div className="border-t pt-6 space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Exemple en russe</p>
          <p className="text-lg" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
            {word.exampleRussian}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Exemple en français</p>
          <p className="text-lg italic">{word.exampleFrench}</p>
        </div>
      </div>

      <div className="mt-6">
        <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary">
          Niveau {word.level}
        </span>
      </div>
    </Card>
  );
}
