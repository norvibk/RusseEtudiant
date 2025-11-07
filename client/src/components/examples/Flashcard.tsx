import Flashcard from '../Flashcard';

export default function FlashcardExample() {
  const mockWord = {
    id: '1',
    russian: 'спасибо',
    french: 'merci',
    exampleRussian: 'Спасибо за помощь!',
    exampleFrench: 'Merci pour ton aide !',
    level: 'A1' as const
  };

  return (
    <div className="p-8 bg-background min-h-screen flex items-center justify-center">
      <Flashcard word={mockWord} />
    </div>
  );
}
