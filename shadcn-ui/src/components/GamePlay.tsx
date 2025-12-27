import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, Save, Sparkles } from 'lucide-react';
import { DifficultyLevel, PlayerMode, GameLogic, QuestionType, Question } from '@/lib/gameLogic';
import { StorageManager } from '@/lib/storage';
import SpinWheel from './SpinWheel';
import QuestionCard from './QuestionCard';

interface GamePlayProps {
  difficulty: DifficultyLevel;
  mode: PlayerMode;
  onBack: () => void;
}

export default function GamePlay({ difficulty, mode, onBack }: GamePlayProps) {
  const [gameLogic] = useState(() => new GameLogic());
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [gamePhase, setGamePhase] = useState<'spin' | 'question'>('spin');
  const [players, setPlayers] = useState<string[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [questionsGenerated, setQuestionsGenerated] = useState<Question[]>([]);
  const [showPlayerSetup, setShowPlayerSetup] = useState(true);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);

  useEffect(() => {
    // Load saved questions if available
    const savedData = StorageManager.loadQuestions();
    if (savedData && savedData.gameSettings.difficulty === difficulty && savedData.gameSettings.mode === mode) {
      setQuestionsGenerated(savedData.questions);
    }
  }, [difficulty, mode]);

  const handlePlayerSetup = () => {
    if (mode === 'two-player') {
      setPlayers(['Player 1', 'Player 2']);
    } else {
      // For group mode, ensure we have at least 3 players
      if (players.length < 3) {
        setPlayers(['Player 1', 'Player 2', 'Player 3']);
      }
    }
    setShowPlayerSetup(false);
  };

  const addPlayer = () => {
    if (newPlayerName.trim() && players.length < 8) {
      setPlayers([...players, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const removePlayer = (index: number) => {
    if (players.length > (mode === 'two-player' ? 2 : 3)) {
      const newPlayers = players.filter((_, i) => i !== index);
      setPlayers(newPlayers);
      if (currentPlayerIndex >= newPlayers.length) {
        setCurrentPlayerIndex(0);
      }
    }
  };

  const handleSpinResult = async (type: QuestionType) => {
    setIsSpinning(true);
    setIsGeneratingQuestion(true);
    
    try {
      // Generate question (may use AI if needed)
      const question = await gameLogic.generateQuestion(difficulty, mode, type);
      
      setTimeout(() => {
        setCurrentQuestion(question);
        setQuestionsGenerated(prev => [...prev, question]);
        setGamePhase('question');
        setIsSpinning(false);
        setIsGeneratingQuestion(false);
      }, 2000);
    } catch (error) {
      console.error('Error generating question:', error);
      setIsSpinning(false);
      setIsGeneratingQuestion(false);
    }
  };

  const handleNextRound = () => {
    setCurrentQuestion(null);
    setGamePhase('spin');
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
  };

  const handleQuestionComplete = () => {
    // Save questions for offline play
    StorageManager.saveQuestions(questionsGenerated, difficulty, mode);
  };

  const getCurrentPlayer = () => {
    return players[currentPlayerIndex] || 'Player';
  };

  const getDifficultyDisplay = (diff: DifficultyLevel) => {
    return diff.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getAIGeneratedCount = () => {
    return questionsGenerated.filter(q => q.isAIGenerated).length;
  };

  if (showPlayerSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-gray-900/90 border-purple-500/30">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-white text-center mb-6">
                {mode === 'two-player' ? 'Two Player Setup' : 'Group Setup'}
              </h2>
              
              {mode === 'group' && (
                <div className="mb-6">
                  <div className="flex space-x-2 mb-4">
                    <input
                      type="text"
                      value={newPlayerName}
                      onChange={(e) => setNewPlayerName(e.target.value)}
                      placeholder="Enter player name"
                      className="flex-1 px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none"
                      onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
                    />
                    <Button onClick={addPlayer} disabled={!newPlayerName.trim() || players.length >= 8}>
                      Add
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    {players.map((player, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
                        <span className="text-white">{player}</span>
                        {players.length > 3 && (
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removePlayer(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-gray-400 text-sm mt-4">
                    {mode === 'group' ? `Minimum 3 players, maximum 8. Current: ${players.length}` : 'Two players required'}
                  </p>
                </div>
              )}
              
              <Button
                onClick={handlePlayerSetup}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg"
                disabled={mode === 'group' && players.length < 3}
              >
                Start Game
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Setup
          </Button>
          
          <div className="flex items-center space-x-4">
            <Badge className="bg-purple-600 text-white px-3 py-1">
              {getDifficultyDisplay(difficulty)}
            </Badge>
            <Badge className="bg-indigo-600 text-white px-3 py-1">
              <Users className="w-4 h-4 mr-1" />
              {mode === 'two-player' ? '2 Players' : `${players.length} Players`}
            </Badge>
            {questionsGenerated.length > 0 && (
              <Badge className="bg-green-600 text-white px-3 py-1">
                <Save className="w-4 h-4 mr-1" />
                {questionsGenerated.length} Saved
              </Badge>
            )}
            {getAIGeneratedCount() > 0 && (
              <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-3 py-1">
                <Sparkles className="w-4 h-4 mr-1" />
                {getAIGeneratedCount()} AI
              </Badge>
            )}
          </div>
        </div>

        {/* Generating Indicator */}
        {isGeneratingQuestion && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-cyan-300 text-sm font-medium">Generating unique question...</span>
            </div>
          </div>
        )}

        {/* Game Content */}
        <div className="text-center">
          {gamePhase === 'spin' ? (
            <div>
              <h2 className="text-4xl font-bold text-white mb-8">
                {getCurrentPlayer()}'s Turn
              </h2>
              <SpinWheel onSelect={handleSpinResult} isSpinning={isSpinning} />
            </div>
          ) : (
            currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                onNext={handleNextRound}
                onComplete={handleQuestionComplete}
                currentPlayer={getCurrentPlayer()}
              />
            )
          )}
        </div>

        {/* Game Stats */}
        <div className="mt-12 text-center">
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-purple-400">{questionsGenerated.length}</p>
                  <p className="text-gray-400">Questions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-400">
                    {questionsGenerated.filter(q => q.type === 'truth').length}
                  </p>
                  <p className="text-gray-400">Truths</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-400">
                    {questionsGenerated.filter(q => q.type === 'dare').length}
                  </p>
                  <p className="text-gray-400">Dares</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-cyan-400">{getAIGeneratedCount()}</p>
                  <p className="text-gray-400">AI Generated</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">{players.length}</p>
                  <p className="text-gray-400">Players</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}