import { VocabularyWord } from '@shared/schema';
import { vocabularyData } from './vocabulary';

export interface ThemeCategory {
  id: string;
  name: string;
  icon: string;
  words: VocabularyWord[];
}

export const vocabularyThemes: ThemeCategory[] = [
  {
    id: 'greetings',
    name: 'Salutations et politesse',
    icon: '👋',
    words: vocabularyData.filter(w => 
      ['привет', 'спасибо', 'пожалуйста', 'до свидания', 'да', 'нет'].includes(w.russian)
    )
  },
  {
    id: 'daily-life',
    name: 'Vie quotidienne',
    icon: '🏠',
    words: vocabularyData.filter(w => 
      ['дом', 'вода', 'еда', 'семья', 'школа', 'город', 'время', 'день', 'ночь', 'квартира', 'улица'].includes(w.russian)
    )
  },
  {
    id: 'people',
    name: 'Personnes et relations',
    icon: '👥',
    words: vocabularyData.filter(w => 
      ['друг', 'человек', 'врач'].includes(w.russian)
    )
  },
  {
    id: 'activities',
    name: 'Activités et loisirs',
    icon: '🎭',
    words: vocabularyData.filter(w => 
      ['книга', 'музыка', 'спорт', 'кино', 'искусство'].includes(w.russian)
    )
  },
  {
    id: 'work-study',
    name: 'Travail et études',
    icon: '📚',
    words: vocabularyData.filter(w => 
      ['работа', 'учиться', 'образование', 'опыт', 'исследование'].includes(w.russian)
    )
  },
  {
    id: 'shopping-travel',
    name: 'Achats et voyages',
    icon: '🛒',
    words: vocabularyData.filter(w => 
      ['магазин', 'деньги', 'путешествие', 'ресторан', 'автобус', 'билет'].includes(w.russian)
    )
  },
  {
    id: 'health',
    name: 'Santé',
    icon: '🏥',
    words: vocabularyData.filter(w => 
      ['здоровье', 'врач'].includes(w.russian)
    )
  },
  {
    id: 'technology',
    name: 'Technologie',
    icon: '💻',
    words: vocabularyData.filter(w => 
      ['компьютер', 'телефон', 'технология'].includes(w.russian)
    )
  },
  {
    id: 'society',
    name: 'Société et culture',
    icon: '🌍',
    words: vocabularyData.filter(w => 
      ['общество', 'политика', 'экономика', 'культура', 'природа', 'окружающая среда'].includes(w.russian)
    )
  },
  {
    id: 'abstract',
    name: 'Concepts abstraits',
    icon: '💭',
    words: vocabularyData.filter(w => 
      ['достижение', 'развитие', 'возможность', 'проблема', 'решение', 'влияние', 'отношение', 'цель', 'сущность', 'противоречие', 'доказательство', 'последствие', 'взаимодействие', 'формирование', 'осуществление', 'воздействие', 'преимущество', 'недостаток', 'стремление', 'восприятие', 'склонность', 'устойчивость', 'эффективность', 'целесообразность'].includes(w.russian)
    )
  },
  {
    id: 'actions',
    name: 'Actions et verbes',
    icon: '⚡',
    words: vocabularyData.filter(w => 
      ['любить', 'хотеть', 'участие', 'предполагать', 'предпринимать'].includes(w.russian)
    )
  },
  {
    id: 'food-dining',
    name: 'Alimentation',
    icon: '🍽️',
    words: vocabularyData.filter(w => 
      ['еда', 'завтрак', 'ресторан', 'вода'].includes(w.russian)
    )
  },
  {
    id: 'weather',
    name: 'Météo et nature',
    icon: '🌤️',
    words: vocabularyData.filter(w => 
      ['погода', 'природа'].includes(w.russian)
    )
  },
  {
    id: 'misc',
    name: 'Autres',
    icon: '📌',
    words: vocabularyData.filter(w => 
      ['вопрос', 'совокупность'].includes(w.russian)
    )
  }
];
