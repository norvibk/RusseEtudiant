import { Button } from '@/components/ui/button';

type Level = 'A1' | 'A2' | 'B1' | 'B2';

interface LevelSelectorProps {
  selectedLevel: Level;
  onLevelChange: (level: Level) => void;
}

export default function LevelSelector({ selectedLevel, onLevelChange }: LevelSelectorProps) {
  const levels: Level[] = ['A1', 'A2', 'B1', 'B2'];

  return (
    <div className="flex flex-wrap gap-2 md:gap-4 justify-center">
      {levels.map((level) => (
        <Button
          key={level}
          data-testid={`button-level-${level}`}
          onClick={() => onLevelChange(level)}
          variant={selectedLevel === level ? 'default' : 'outline'}
          className="min-w-16 sm:min-w-20 transition-all"
        >
          {level}
        </Button>
      ))}
    </div>
  );
}
