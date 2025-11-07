import QuizCard from '../QuizCard';

export default function QuizCardExample() {
  const mockWord = {
    id: '1',
    russian: 'книга',
    french: 'livre',
    exampleRussian: 'Я читаю интересную книгу.',
    exampleFrench: 'Je lis un livre intéressant.',
    level: 'A1' as const
  };

  const options = ['maison', 'livre', 'chat', 'voiture'];

  return (
    <div className="p-8 bg-background min-h-screen flex items-center justify-center">
      <QuizCard
        word={mockWord}
        options={options}
        onAnswer={(correct) => console.log(correct ? 'Correct!' : 'Wrong!')}
      />
    </div>
  );
}
