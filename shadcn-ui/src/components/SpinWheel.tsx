import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { QuestionType } from '@/lib/gameLogic';
import { Sparkles } from 'lucide-react';

interface SpinWheelProps {
  onSelect: (type: QuestionType) => void;
  isSpinning: boolean;
}

export default function SpinWheel({ onSelect, isSpinning }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (isSpinning) return;

    // Ensure truly random and fair selection
    const randomResult = Math.random();
    const isTruth = randomResult < 0.5; // Exactly 50/50 chance
    
    // Calculate rotation: multiple full spins (5-8 rotations)
    const baseRotation = 1800 + Math.random() * 1080; // 5-8 full rotations
    
    setRotation(prev => prev + baseRotation);

    // Trigger result after animation
    setTimeout(() => {
      onSelect(isTruth ? 'truth' : 'dare');
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Spinning Wheel Container */}
      <div className="relative">
        {/* Main Wheel */}
        <div
          className={`w-80 h-80 rounded-full relative overflow-hidden shadow-2xl border-8 border-purple-600 transition-transform ease-out ${
            isSpinning ? 'duration-[3000ms]' : 'duration-500'
          }`}
          style={{ 
            transform: `rotate(${rotation}deg)`,
            background: 'conic-gradient(from 0deg, #8b5cf6 0deg, #ec4899 60deg, #8b5cf6 120deg, #ec4899 180deg, #8b5cf6 240deg, #ec4899 300deg, #8b5cf6 360deg)',
          }}
        >
          {/* Decorative Elements - Stars */}
          {[0, 60, 120, 180, 240, 300].map((angle, index) => (
            <div
              key={index}
              className="absolute top-1/2 left-1/2 w-full h-1"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
              }}
            >
              <div className="absolute right-8 top-1/2 -translate-y-1/2">
                <Sparkles className="w-8 h-8 text-white opacity-80" />
              </div>
            </div>
          ))}

          {/* Center Circle with Gradient */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-purple-600 shadow-2xl flex items-center justify-center border-8 border-white">
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-white mx-auto mb-2" />
              <div className="text-white font-bold text-xl tracking-wider">SPIN</div>
            </div>
          </div>

          {/* Dividing Lines */}
          {[0, 60, 120, 180, 240, 300].map((angle, index) => (
            <div
              key={`line-${index}`}
              className="absolute top-1/2 left-1/2 w-full h-1 bg-white/30"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                transformOrigin: 'center',
              }}
            />
          ))}
        </div>

        {/* Pointer Arrow - Fixed at top */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="relative">
            <div className="w-0 h-0 border-l-[24px] border-r-[24px] border-t-[36px] border-l-transparent border-r-transparent border-t-purple-600 drop-shadow-lg" />
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-r-[20px] border-t-[30px] border-l-transparent border-r-transparent border-t-white" />
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl -z-10 animate-pulse" />
      </div>

      {/* Spin Button */}
      <Button
        onClick={handleSpin}
        disabled={isSpinning}
        className="px-12 py-8 text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        <span className="flex items-center gap-3">
          <Sparkles className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
          {isSpinning ? 'Spinning...' : 'SPIN NOW!'}
          <Sparkles className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
        </span>
      </Button>

      {/* Status Text */}
      {isSpinning && (
        <div className="text-white text-lg font-semibold animate-pulse">
          🎲 Let fate decide...
        </div>
      )}
    </div>
  );
}