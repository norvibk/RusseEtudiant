import { useState } from 'react';
import LevelSelector from '../LevelSelector';

export default function LevelSelectorExample() {
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');

  return (
    <div className="p-8 bg-background min-h-screen">
      <LevelSelector selectedLevel={level} onLevelChange={setLevel} />
    </div>
  );
}
