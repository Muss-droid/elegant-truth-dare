import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Heart, Flame, Zap, Star } from 'lucide-react';
import { DifficultyLevel, PlayerMode } from '@/lib/gameLogic';

interface GameSetupProps {
  onStartGame: (difficulty: DifficultyLevel, mode: PlayerMode) => void;
}

export default function GameSetup({ onStartGame }: GameSetupProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('beginner');
  const [selectedMode, setSelectedMode] = useState<PlayerMode>('two-player');

  const difficulties = [
    {
      id: 'beginner' as DifficultyLevel,
      name: 'Beginner',
      icon: Star,
      description: 'Safe and fun for everyone',
      color: 'bg-green-500',
      gradient: 'from-green-400 to-green-600'
    },
    {
      id: 'mild' as DifficultyLevel,
      name: 'Mild',
      icon: Heart,
      description: 'Getting a bit more personal',
      color: 'bg-blue-500',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      id: 'hot-sauce' as DifficultyLevel,
      name: 'Hot Sauce',
      icon: Flame,
      description: 'Spicy and challenging',
      color: 'bg-orange-500',
      gradient: 'from-orange-400 to-red-500'
    },
    {
      id: 'kinky' as DifficultyLevel,
      name: 'Kinky',
      icon: Zap,
      description: 'Adults only - NSFW content',
      color: 'bg-purple-500',
      gradient: 'from-purple-400 to-pink-500'
    }
  ];

  const playerModes = [
    {
      id: 'two-player' as PlayerMode,
      name: 'Two Player',
      icon: Heart,
      description: 'Intimate questions for couples or close friends',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      id: 'group' as PlayerMode,
      name: 'Group Play',
      icon: Users,
      description: 'Perfect for parties and group settings',
      gradient: 'from-indigo-400 to-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
            Truth or Dare
          </h1>
          <p className="text-xl text-gray-300">Choose your adventure level and player mode</p>
        </div>

        {/* Player Mode Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">Player Mode</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {playerModes.map((mode) => (
              <Card
                key={mode.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
                  selectedMode === mode.id
                    ? 'border-purple-400 bg-gradient-to-br from-purple-900/50 to-pink-900/50'
                    : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'
                }`}
                onClick={() => setSelectedMode(mode.id)}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${mode.gradient} flex items-center justify-center mb-4`}>
                    <mode.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-white">{mode.name}</CardTitle>
                  <CardDescription className="text-gray-300">{mode.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">Difficulty Level</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {difficulties.map((difficulty) => (
              <Card
                key={difficulty.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
                  selectedDifficulty === difficulty.id
                    ? 'border-purple-400 bg-gradient-to-br from-purple-900/50 to-pink-900/50'
                    : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'
                }`}
                onClick={() => setSelectedDifficulty(difficulty.id)}
              >
                <CardHeader className="text-center p-4">
                  <div className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-r ${difficulty.gradient} flex items-center justify-center mb-3`}>
                    <difficulty.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-lg">{difficulty.name}</CardTitle>
                  <CardDescription className="text-gray-300 text-sm">{difficulty.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Warning for adult content */}
        {selectedDifficulty === 'kinky' && (
          <div className="mb-8">
            <Card className="border-red-500 bg-red-900/20">
              <CardContent className="p-6 text-center">
                <Badge variant="destructive" className="mb-2">18+ Only</Badge>
                <p className="text-red-300">
                  This difficulty level contains adult content and is intended for mature audiences only.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Start Game Button */}
        <div className="text-center">
          <Button
            onClick={() => onStartGame(selectedDifficulty, selectedMode)}
            className="px-12 py-6 text-xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
          >
            Start Playing
          </Button>
        </div>
      </div>
    </div>
  );
}