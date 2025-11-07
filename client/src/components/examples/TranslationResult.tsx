import { useState } from 'react';
import TranslationResult from '../TranslationResult';

export default function TranslationResultExample() {
  const [isFavorite, setIsFavorite] = useState(false);

  const mockWord = {
    id: '1',
    russian: 'привет',
    french: 'bonjour',
    exampleRussian: 'Привет, как дела?',
    exampleFrench: 'Bonjour, comment ça va ?',
    level: 'A1' as const
  };

  return (
    <div className="p-8 bg-background min-h-screen">
      <div className="max-w-3xl mx-auto">
        <TranslationResult
          word={mockWord}
          isFavorite={isFavorite}
          onToggleFavorite={() => setIsFavorite(!isFavorite)}
        />
      </div>
    </div>
  );
}
