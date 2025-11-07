import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VocabularyWord } from '@shared/schema';
import SuccessAnimation from './SuccessAnimation';

interface QuizCardProps {
  word: VocabularyWord;
  options: string[];
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuizCard({ word, options, onAnswer }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Reset state when word changes
  useEffect(() => {
    setSelectedAnswer(null);
    setHasAnswered(false);
    setShowSuccess(false);
  }, [word.id]);

  const handleAnswer = (answer: string) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(answer);
    setHasAnswered(true);
    const isCorrect = answer === word.french;
    
    if (isCorrect) {
      setShowSuccess(true);
    } else {
      setTimeout(() => onAnswer(isCorrect), 1000);
    }
  };

  const handleSuccessComplete = () => {
    setShowSuccess(false);
    onAnswer(true);
  };

  const getButtonVariant = (option: string) => {
    if (!hasAnswered) return 'outline';
    if (option === word.french) return 'default';
    if (option === selectedAnswer) return 'destructive';
    return 'outline';
  };

  return (
    <>
      <SuccessAnimation show={showSuccess} onComplete={handleSuccessComplete} />
      <Card className="p-6 sm:p-8 max-w-2xl mx-auto backdrop-blur-sm bg-card/90 border-2 shadow-xl" data-testid="card-quiz">
        <div className="mb-6 sm:mb-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Quelle est la traduction de :</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold break-words px-2" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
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
              className="h-12 sm:h-14 text-base sm:text-lg justify-start transition-all"
              disabled={hasAnswered}
            >
              {option}
            </Button>
          ))}
        </div>
      </Card>
    </>
  );
}
