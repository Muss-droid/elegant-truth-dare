import { useState, useEffect } from 'react';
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
    
    // Calculate rotation: multiple full spins + final position
    const baseRotation = 1440 + Math.random() * 720; // 4-6 full rotations
    const targetPosition = isTruth ? 270 : 90; // Truth at 270° (left), Dare at 90° (right)
    
    // Normalize current rotation to 0-360 range
    const currentNormalized = rotation % 360;
    
    // Calculate the shortest path to target position
    const totalRotation = baseRotation + (targetPosition - currentNormalized);
    
    setRotation(prev => prev + totalRotation);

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
          className={`w-64 h-64 rounded-full relative overflow-hidden shadow-2xl border-4 border-gray-800 transition-transform ease-out ${
            isSpinning ? 'duration-[3000ms]' : 'duration-500'
          }`}
          style={{ 
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {/* Truth Section (Left Half) - Blue */}
          <div 
            className="absolute inset-0 bg-blue-500"
            style={{
              clipPath: 'polygon(50% 50%, 0% 0%, 0% 100%)',
            }}
          >
            <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 -rotate-90">
              <div className="text-white font-bold text-3xl tracking-wider">
                TRUTH
              </div>
            </div>
          </div>

          {/* Dare Section (Right Half) - Red */}
          <div 
            className="absolute inset-0 bg-red-500"
            style={{
              clipPath: 'polygon(50% 50%, 100% 0%, 100% 100%)',
            }}
          >
            <div className="absolute top-1/2 right-1/4 transform translate-x-1/2 -translate-y-1/2 rotate-90">
              <div className="text-white font-bold text-3xl tracking-wider">
                DARE
              </div>
            </div>
          </div>

          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-gray-800">
            <Sparkles className="w-6 h-6 text-gray-800" />
          </div>

          {/* Dividing Line */}
          <div className="absolute top-0 left-1/2 w-1 h-full bg-gray-800 transform -translate-x-1/2" />
        </div>

        {/* Pointer Arrow */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-t-[30px] border-l-transparent border-r-transparent border-t-gray-800" />
        </div>
      </div>

      {/* Spin Button */}
      <Button
        onClick={handleSpin}
        disabled={isSpinning}
        className="px-8 py-6 text-xl font-bold bg-gray-800 hover:bg-gray-700 text-white rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        <span className="flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
          {isSpinning ? 'Spinning...' : 'Spin the Wheel!'}
          <Sparkles className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
        </span>
      </Button>

      {/* Legend */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-500 rounded border-2 border-gray-800" />
          <span className="text-white font-semibold">Truth</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-500 rounded border-2 border-gray-800" />
          <span className="text-white font-semibold">Dare</span>
        </div>
      </div>
    </div>
  );
}