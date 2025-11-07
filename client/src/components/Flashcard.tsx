import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { VocabularyWord } from '@shared/schema';

interface FlashcardProps {
  word: VocabularyWord;
}

export default function Flashcard({ word }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 max-w-sm mx-auto">
      <Card
        data-testid="card-flashcard"
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-96 cursor-pointer transition-transform duration-500 hover:scale-105"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {!isFlipped ? (
          <div className="absolute inset-0 p-8 flex flex-col items-center justify-center backface-hidden">
            <div className="text-5xl font-semibold text-center mb-4" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
              {word.russian}
            </div>
            <div className="text-sm text-muted-foreground mt-auto">
              Cliquez pour voir la traduction
            </div>
          </div>
        ) : (
          <div
            className="absolute inset-0 p-8 flex flex-col items-center justify-center"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="text-3xl font-semibold text-center mb-6">
              {word.french}
            </div>
            <div className="space-y-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Exemple</p>
                <p className="text-base italic">{word.exampleFrench}</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground mt-auto">
              Cliquez pour retourner
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
