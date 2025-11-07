import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { VocabularyWord } from '@shared/schema';

interface FlashcardProps {
  word: VocabularyWord;
}

export default function Flashcard({ word }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 w-full max-w-sm mx-auto px-4 sm:px-0">
      <Card
        data-testid="card-flashcard"
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-80 sm:h-96 cursor-pointer transition-all duration-500 hover:scale-105 backdrop-blur-sm bg-card/90 border-2 shadow-2xl"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {!isFlipped ? (
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col items-center justify-center backface-hidden">
            <div className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-center mb-4 break-words w-full" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
              {word.russian}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-auto text-center">
              Appuyez pour voir la traduction
            </div>
          </div>
        ) : (
          <div
            className="absolute inset-0 p-6 sm:p-8 flex flex-col items-center justify-center"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="text-2xl sm:text-3xl font-semibold text-center mb-6 break-words w-full">
              {word.french}
            </div>
            <div className="space-y-4 text-center w-full">
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">Exemple</p>
                <p className="text-sm sm:text-base italic leading-relaxed">{word.exampleFrench}</p>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-auto text-center">
              Appuyez pour retourner
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
