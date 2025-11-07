import SearchHistory from '../SearchHistory';

export default function SearchHistoryExample() {
  const mockHistory = [
    { word: 'bonjour', direction: 'FR_RU' as const, timestamp: Date.now() },
    { word: 'merci', direction: 'FR_RU' as const, timestamp: Date.now() - 1000 },
    { word: 'привет', direction: 'RU_FR' as const, timestamp: Date.now() - 2000 }
  ];

  return (
    <div className="p-8 bg-background min-h-screen">
      <SearchHistory
        items={mockHistory}
        onItemClick={(item) => console.log('Clicked:', item.word)}
        onClear={() => console.log('Clear history')}
      />
    </div>
  );
}
