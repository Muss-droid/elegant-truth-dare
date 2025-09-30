# Truth or Dare Game MVP - Implementation Plan

## Core Features to Implement:
1. **Game Setup Screen** - Player mode selection (2-player vs group) and difficulty level selection
2. **Main Game Interface** - Elegant spinning wheel/button to select truth or dare
3. **AI Question Generator** - Generate questions based on mode and difficulty level
4. **Offline Storage** - Save generated questions for offline play
5. **Player Management** - Handle turns for different player modes
6. **Responsive Design** - Modern, stylish UI with animations

## Files to Create:
1. `src/pages/Index.tsx` - Main game interface and routing
2. `src/components/GameSetup.tsx` - Initial setup screen
3. `src/components/GamePlay.tsx` - Main gameplay interface
4. `src/components/SpinWheel.tsx` - Interactive truth/dare selector
5. `src/components/QuestionCard.tsx` - Display questions/dares elegantly
6. `src/lib/gameLogic.ts` - Game logic and AI question generation
7. `src/lib/storage.ts` - Offline storage management
8. `index.html` - Update title and meta tags

## Difficulty Levels:
- Beginner: Safe, fun questions for all ages
- Mild: Slightly more personal questions
- Hot Sauce: Spicy, challenging questions
- Kinky: Adult-oriented content

## Player Modes:
- Two Player: Intimate questions for couples/close friends
- Group: Questions suitable for group settings

## Technical Approach:
- Use React hooks for state management
- LocalStorage for offline question caching
- Tailwind CSS for styling with gradients and animations
- Shadcn/ui components for elegant UI elements
- Mock AI generation (simulated with predefined question pools)