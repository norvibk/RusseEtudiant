import { useState, useEffect } from 'react';
import LevelSelector from '@/components/LevelSelector';
import Flashcard from '@/components/Flashcard';
import QuizCard from '@/components/QuizCard';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Trophy, Heart } from 'lucide-react';
import { vocabularyData } from '@/data/vocabulary';
import { VocabularyWord } from '@shared/schema';

type Level = 'A1' | 'A2' | 'B1' | 'B2';
type Mode = 'flashcard' | 'quiz' | 'favorites';

export default function Flashcards() {
  const [level, setLevel] = useState<Level>('A1');
  const [mode, setMode] = useState<Mode>('flashcard');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  const getCurrentWords = (): VocabularyWord[] => {
    if (mode === 'favorites') {
      return vocabularyData.filter(w => favorites.includes(w.id));
    }
    return vocabularyData.filter(w => w.level === level);
  };

  const words = getCurrentWords();
  const currentWord = words[currentIndex];

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (isCorrect) setScore(score + 1);
    setQuestionCount(questionCount + 1);
    
    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
    }, 1500);
  };

  const getRandomOptions = (correctAnswer: string): string[] => {
    const allWords = vocabularyData.filter(w => w.french !== correctAnswer);
    const shuffled = allWords.sort(() => 0.5 - Math.random());
    const wrongAnswers = shuffled.slice(0, 3).map(w => w.french);
    const options = [...wrongAnswers, correctAnswer];
    return options.sort(() => 0.5 - Math.random());
  };

  const resetQuiz = () => {
    setScore(0);
    setQuestionCount(0);
    setCurrentIndex(0);
  };

  if (mode === 'favorites' && words.length === 0) {
    return (
      <div className="min-h-screen py-8 sm:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-primary via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Mes Favoris
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">Vos mots favoris enregistrés</p>
          </div>
          
          <div className="flex gap-4 justify-center mb-12">
            <Button
              data-testid="button-mode-flashcard"
              onClick={() => setMode('flashcard')}
              variant="outline"
            >
              Flashcards
            </Button>
            <Button
              data-testid="button-mode-favorites"
              variant="default"
            >
              <Heart className="h-4 w-4 mr-2" />
              Favoris
            </Button>
          </div>

          <div className="text-center py-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-xl text-muted-foreground mb-4">Aucun mot favori pour le moment</p>
            <p className="text-sm text-muted-foreground">Ajoutez des mots à vos favoris depuis le dictionnaire</p>
          </div>
        </div>
      </div>
    );
  }

  if (!currentWord) return null;

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-primary via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Apprentissage du Vocabulaire
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">Pratiquez avec des flashcards et des quiz</p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Button
            data-testid="button-mode-flashcard"
            onClick={() => { setMode('flashcard'); resetQuiz(); }}
            variant={mode === 'flashcard' ? 'default' : 'outline'}
          >
            Flashcards
          </Button>
          <Button
            data-testid="button-mode-quiz"
            onClick={() => { setMode('quiz'); resetQuiz(); }}
            variant={mode === 'quiz' ? 'default' : 'outline'}
          >
            <Trophy className="h-4 w-4 mr-2" />
            Mode Quiz
          </Button>
          <Button
            data-testid="button-mode-favorites"
            onClick={() => { setMode('favorites'); resetQuiz(); setCurrentIndex(0); }}
            variant={mode === 'favorites' ? 'default' : 'outline'}
          >
            <Heart className="h-4 w-4 mr-2" />
            Favoris ({favorites.length})
          </Button>
        </div>

        {mode !== 'favorites' && (
          <div className="mb-12">
            <LevelSelector selectedLevel={level} onLevelChange={(l) => { setLevel(l); setCurrentIndex(0); resetQuiz(); }} />
          </div>
        )}

        {mode === 'quiz' && questionCount > 0 && (
          <div className="text-center mb-6">
            <p className="text-lg">
              Score: <span className="font-bold text-primary">{score}</span> / {questionCount}
            </p>
          </div>
        )}

        <div className="mb-8">
          {mode === 'flashcard' || mode === 'favorites' ? (
            <Flashcard word={currentWord} />
          ) : (
            <QuizCard
              word={currentWord}
              options={getRandomOptions(currentWord.french)}
              onAnswer={handleQuizAnswer}
            />
          )}
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button
            data-testid="button-previous"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            size="icon"
            variant="outline"
            className="h-14 w-14"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <span className="text-sm text-muted-foreground min-w-24 text-center">
            {currentIndex + 1} / {words.length}
          </span>
          
          <Button
            data-testid="button-next"
            onClick={handleNext}
            disabled={currentIndex === words.length - 1}
            size="icon"
            variant="outline"
            className="h-14 w-14"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
