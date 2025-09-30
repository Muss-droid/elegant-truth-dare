import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Question } from '@/lib/gameLogic';
import { CheckCircle, RotateCcw } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  onNext: () => void;
  onComplete: () => void;
  currentPlayer?: string;
}

export default function QuestionCard({ question, onNext, onComplete, currentPlayer }: QuestionCardProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const handleComplete = () => {
    setIsCompleted(true);
    onComplete();
  };

  const handleNext = () => {
    setIsCompleted(false);
    setTimeLeft(30);
    setTimerActive(false);
    onNext();
  };

  const startTimer = () => {
    setTimerActive(true);
    setTimeLeft(30);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500';
      case 'mild': return 'bg-blue-500';
      case 'hot-sauce': return 'bg-orange-500';
      case 'kinky': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeColor = (type: string) => {
    return type === 'truth' ? 'from-blue-400 to-blue-600' : 'from-red-400 to-red-600';
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-2 border-purple-500/30 shadow-2xl">
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <Badge className={`bg-gradient-to-r ${getTypeColor(question.type)} text-white px-4 py-2 text-lg font-semibold`}>
                {question.type.toUpperCase()}
              </Badge>
              <Badge className={`${getDifficultyColor(question.difficulty)} text-white px-3 py-1`}>
                {question.difficulty.replace('-', ' ').toUpperCase()}
              </Badge>
            </div>
            
            {timerActive && (
              <div className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-400' : 'text-green-400'}`}>
                {timeLeft}s
              </div>
            )}
          </div>

          {/* Current Player */}
          {currentPlayer && (
            <div className="text-center mb-6">
              <p className="text-gray-300 text-lg">
                <span className="text-purple-400 font-semibold">{currentPlayer}</span>'s turn
              </p>
            </div>
          )}

          {/* Question */}
          <div className="text-center mb-8">
            <p className="text-white text-2xl font-medium leading-relaxed">
              {question.text}
            </p>
          </div>

          {/* Timer and Action Buttons */}
          <div className="flex flex-col space-y-4">
            {!timerActive && !isCompleted && question.type === 'dare' && (
              <Button
                onClick={startTimer}
                className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold rounded-lg"
              >
                Start 30s Timer
              </Button>
            )}

            <div className="flex space-x-4">
              <Button
                onClick={handleComplete}
                disabled={isCompleted}
                className={`flex-1 py-3 font-semibold rounded-lg transition-all duration-300 ${
                  isCompleted
                    ? 'bg-green-600 text-white'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white'
                }`}
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                {isCompleted ? 'Completed!' : 'Mark Complete'}
              </Button>

              <Button
                onClick={handleNext}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Next Round
              </Button>
            </div>
          </div>

          {/* Completion Message */}
          {isCompleted && (
            <div className="mt-6 p-4 bg-green-900/30 border border-green-500/30 rounded-lg text-center">
              <p className="text-green-400 font-semibold">
                Great job! Ready for the next challenge?
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}