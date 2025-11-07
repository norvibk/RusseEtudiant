# Design Guidelines: Dico Russe Étudiant

## Design Approach

**Selected Approach**: Hybrid - Material Design foundation with educational app best practices (inspired by Duolingo, Quizlet, Memrise)

**Rationale**: Educational tools require clarity, consistency, and approachability. Material Design provides structured patterns for information-dense interfaces while allowing customization for engaging learning experiences.

**Core Principles**:
- Clarity over decoration - prioritize readability for dual alphabets (Latin/Cyrillic)
- Progressive disclosure - reveal complexity gradually
- Encouraging feedback - celebrate learning progress
- Spatial consistency - predictable layouts reduce cognitive load

## Typography

**Font Families**:
- Primary: Inter (via Google Fonts) - excellent legibility for UI elements
- Cyrillic Display: Noto Sans (via Google Fonts) - comprehensive Cyrillic support with excellent readability

**Hierarchy**:
- Page Titles: text-3xl md:text-4xl font-bold
- Section Headers: text-xl md:text-2xl font-semibold
- Dictionary Results: text-2xl md:text-3xl (Russian words deserve prominence)
- Body Text: text-base md:text-lg
- Labels/Metadata: text-sm font-medium
- Flashcard Front (Russian): text-4xl md:text-5xl font-semibold
- Flashcard Back (French): text-xl md:text-2xl

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, and 12 for consistency
- Micro spacing: p-2, gap-2 (tight component internals)
- Standard spacing: p-4, gap-4, m-4 (default component padding)
- Section spacing: py-8, px-6 (cards, containers)
- Page sections: py-12 md:py-16 (major layout divisions)

**Container Strategy**:
- Max-width: max-w-6xl mx-auto for main content areas
- Dictionary results: max-w-3xl for optimal reading
- Flashcard display: max-w-md for focused card experience

**Grid Patterns**:
- Flashcard grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Quiz options: grid grid-cols-1 gap-4 (mobile-first stacking)
- History items: space-y-2 (vertical list)

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed position with subtle shadow
- Two-tab structure: "Dictionnaire" | "Flashcards"
- Active state: bold text with bottom border accent (border-b-2)
- Language indicator icons (🇫🇷/🇷🇺) integrated into tabs
- Padding: py-4 px-6

### Dictionary Section

**Search Interface**:
- Prominent search bar: rounded-lg border-2 with focus ring
- Input height: h-12 md:h-14 for easy tap targets
- Direction toggle button integrated into search bar (right side)
- Voice pronunciation button: circular, absolute positioned top-right of result card

**Translation Result Card**:
- Elevated card: shadow-lg rounded-xl
- Internal padding: p-6 md:p-8
- Russian word: prominent at top with generous letter-spacing
- French translation: clear separation with subtle divider (border-t mt-4 pt-4)
- Example sentences: indented block with italic styling
- Favorite button: heart icon, top-right absolute position

**Search History**:
- Compact list beneath search bar
- Each item: py-2 px-4 rounded-md, clickable
- Show last 5 searches with clear button

### Flashcards Section

**Level Selector**:
- Horizontal pill buttons: A1 | A2 | B1 | B2
- Active state: filled background with bold text
- Spacing: gap-2 md:gap-4 in flex container

**Flashcard Component**:
- Card dimensions: aspect-[3/4] max-w-sm mx-auto
- 3D flip animation (transform perspective)
- Front: Russian word centered, minimal design
- Back: French translation + example sentence
- Shadow: shadow-2xl for depth
- Border radius: rounded-2xl
- Tap anywhere to flip indicator at bottom

**Navigation Controls**:
- Previous/Next buttons: fixed bottom positioning
- Large circular buttons with arrow icons (h-14 w-14)
- Positioned: left-6 and right-6 from edges

### Quiz Mode

**Question Card**:
- Similar card structure to flashcards
- Question text: prominent, centered
- Answer options: 4 buttons in vertical stack, gap-3
- Button height: h-14 for comfortable interaction
- Feedback states: immediate visual response (correct/incorrect)

**Progress Indicator**:
- Top of screen: "Question 5/10" with progress bar
- Score display: positioned top-right corner

**Results Screen**:
- Full-screen overlay with celebration or encouragement
- Large score display: text-6xl font-bold
- Retry/Continue buttons below

### Interactive Elements

**Primary Buttons**:
- Height: h-12 md:h-14
- Rounded: rounded-lg
- Font weight: font-semibold
- Padding: px-6 py-3

**Icon Buttons**:
- Circular: rounded-full
- Consistent size: h-10 w-10 md:h-12 md:w-12
- Centered icons using flex

**Cards**:
- Standard elevation: shadow-md
- Hover lift: transition-transform hover:scale-[1.02]
- Border radius: rounded-xl

### Favorites System
- Heart icon toggle: outline when not saved, filled when saved
- Favorites page: same grid structure as flashcards
- Empty state: centered message with illustration suggestion

## Responsive Behavior

**Mobile (base)**:
- Single column layouts throughout
- Full-width search and cards
- Bottom navigation for flashcard controls
- Reduced font sizes and padding

**Tablet (md:)**:
- Two-column flashcard grids
- Increased spacing and font sizes
- Side-by-side dictionary examples

**Desktop (lg:)**:
- Three-column flashcard grids
- Maximum card widths enforced
- Generous whitespace around content areas

## Images

**Not Required**: This application is content-focused (text/vocabulary) and doesn't need hero images or decorative photography. All visual interest comes from typography hierarchy, card layouts, and interactive elements.

**Icon Usage**: Heroicons for UI elements (search, heart, arrow navigation, audio speaker)

## Accessibility Notes

- Clear focus indicators on all interactive elements (ring-2 focus-visible)
- ARIA labels for language toggles and audio buttons
- Semantic HTML throughout (nav, main, section)
- Sufficient contrast ratios between all text and backgrounds
- Keyboard navigation support for flashcard flipping (Space/Enter)