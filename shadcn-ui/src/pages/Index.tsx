import { useState } from 'react';
import { DifficultyLevel, PlayerMode } from '@/lib/gameLogic';
import GameSetup from '@/components/GameSetup';
import GamePlay from '@/components/GamePlay';

export default function Index() {
  const [gameStarted, setGameStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('beginner');
  const [mode, setMode] = useState<PlayerMode>('two-player');

  const handleStartGame = (selectedDifficulty: DifficultyLevel, selectedMode: PlayerMode) => {
    setDifficulty(selectedDifficulty);
    setMode(selectedMode);
    setGameStarted(true);
  };

  const handleBackToSetup = () => {
    setGameStarted(false);
  };

  return (
    <div>
      {!gameStarted ? (
        <GameSetup onStartGame={handleStartGame} />
      ) : (
        <GamePlay
          difficulty={difficulty}
          mode={mode}
          onBack={handleBackToSetup}
        />
      )}
    </div>
  );
}