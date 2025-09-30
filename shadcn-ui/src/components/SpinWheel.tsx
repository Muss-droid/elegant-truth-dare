import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { QuestionType } from '@/lib/gameLogic';

interface SpinWheelProps {
  onSelect: (type: QuestionType) => void;
  isSpinning: boolean;
}

export default function SpinWheel({ onSelect, isSpinning }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (isSpinning) return;

    // Random rotation between 720 and 1440 degrees (2-4 full rotations)
    const randomRotation = 720 + Math.random() * 720;
    setRotation(prev => prev + randomRotation);

    // Determine result based on final rotation
    setTimeout(() => {
      const finalRotation = randomRotation % 360;
      const result: QuestionType = finalRotation < 180 ? 'truth' : 'dare';
      onSelect(result);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Spinning Wheel */}
      <div className="relative">
        <div
          className={`w-64 h-64 rounded-full relative overflow-hidden shadow-2xl transition-transform duration-2000 ease-out ${
            isSpinning ? 'animate-pulse' : ''
          }`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Truth Half */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white font-bold text-2xl transform -rotate-45 translate-x-8">
                TRUTH
              </div>
            </div>
          </div>
          
          {/* Dare Half */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 clip-path-half">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white font-bold text-2xl transform rotate-45 -translate-x-8">
                DARE
              </div>
            </div>
          </div>

          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>
        </div>

        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-yellow-400"></div>
        </div>
      </div>

      {/* Spin Button */}
      <Button
        onClick={handleSpin}
        disabled={isSpinning}
        className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full shadow-xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSpinning ? 'Spinning...' : 'Spin the Wheel!'}
      </Button>

      <style jsx>{`
        .clip-path-half {
          clip-path: polygon(50% 50%, 100% 0%, 100% 100%);
        }
        .duration-2000 {
          transition-duration: 2000ms;
        }
      `}</style>
    </div>
  );
}