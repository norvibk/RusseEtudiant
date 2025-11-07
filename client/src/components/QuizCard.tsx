import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VocabularyWord } from '@shared/schema';

interface QuizCardProps {
  word: VocabularyWord;
  options: string[];
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuizCard({ word, options, onAnswer }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleAnswer = (answer: string) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(answer);
    setHasAnswered(true);
    const isCorrect = answer === word.french;
    setTimeout(() => onAnswer(isCorrect), 1000);
  };

  const getButtonVariant = (option: string) => {
    if (!hasAnswered) return 'outline';
    if (option === word.french) return 'default';
    if (option === selectedAnswer) return 'destructive';
    return 'outline';
  };

  return (
    <Card className="p-8 max-w-2xl mx-auto" data-testid="card-quiz">
      <div className="mb-8 text-center">
        <p className="text-sm text-muted-foreground mb-4">Quelle est la traduction de :</p>
        <h2 className="text-4xl font-semibold" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
          {word.russian}
        </h2>
      </div>

      <div className="grid gap-3">
        {options.map((option, index) => (
          <Button
            key={index}
            data-testid={`button-answer-${index}`}
            onClick={() => handleAnswer(option)}
            variant={getButtonVariant(option)}
            className="h-14 text-lg justify-start"
            disabled={hasAnswered}
          >
            {option}
          </Button>
        ))}
      </div>
    </Card>
  );
}
