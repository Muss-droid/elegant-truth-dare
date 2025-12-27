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
  const [glowIntensity, setGlowIntensity] = useState(0);

  useEffect(() => {
    if (isSpinning) {
      const interval = setInterval(() => {
        setGlowIntensity(prev => (prev + 0.1) % 1);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isSpinning]);

  const handleSpin = () => {
    if (isSpinning) return;

    // Ensure truly random and fair selection
    const randomResult = Math.random();
    const isTruth = randomResult < 0.5; // Exactly 50/50 chance
    
    // Calculate rotation: multiple full spins + final position
    // Pointer is at top (0°), Truth is on LEFT half, Dare is on RIGHT half
    // When pointer points to left side (270°), it should be Truth
    // When pointer points to right side (90°), it should be Dare
    const baseRotation = 1440 + Math.random() * 720; // 4-6 full rotations
    const targetPosition = isTruth ? 270 : 90; // Truth at 270° (left), Dare at 90° (right)
    
    // Normalize current rotation to 0-360 range
    const currentNormalized = rotation % 360;
    
    // Calculate the shortest path to target position
    // We want to add full rotations + reach the exact target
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
        {/* Outer Glow Ring */}
        <div 
          className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-300 ${
            isSpinning ? 'opacity-100' : 'opacity-60'
          }`}
          style={{
            background: `conic-gradient(from 0deg, 
              rgba(59, 130, 246, ${0.6 + glowIntensity * 0.4}) 0deg 180deg, 
              rgba(239, 68, 68, ${0.6 + glowIntensity * 0.4}) 180deg 360deg)`,
            width: '320px',
            height: '320px',
            left: '-32px',
            top: '-32px',
          }}
        />

        {/* Main Wheel */}
        <div
          className={`w-64 h-64 rounded-full relative overflow-hidden shadow-2xl border-4 border-white/30 transition-transform ease-out ${
            isSpinning ? 'duration-[3000ms]' : 'duration-500'
          }`}
          style={{ 
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {/* Truth Section (Left Half) - Blue Gradient */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 30%, #2563eb 60%, #1d4ed8 100%)',
              clipPath: 'polygon(50% 50%, 0% 0%, 0% 100%)',
              boxShadow: 'inset -4px 0 12px rgba(37, 99, 235, 0.6)'
            }}
          >
            {/* Truth Pattern Overlay */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.3) 0%, transparent 50%)',
            }} />
            
            <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 -rotate-90">
              <div className="text-white font-bold text-2xl tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" style={{
                textShadow: '0 0 20px rgba(96, 165, 250, 0.8), 0 0 40px rgba(59, 130, 246, 0.6)'
              }}>
                TRUTH
              </div>
            </div>
          </div>

          {/* Dare Section (Right Half) - Red Gradient */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #f87171 0%, #ef4444 30%, #dc2626 60%, #b91c1c 100%)',
              clipPath: 'polygon(50% 50%, 100% 0%, 100% 100%)',
              boxShadow: 'inset 4px 0 12px rgba(220, 38, 38, 0.6)'
            }}
          >
            {/* Dare Pattern Overlay */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'radial-gradient(circle at 75% 25%, rgba(255,255,255,0.3) 0%, transparent 50%)',
            }} />
            
            <div className="absolute top-1/2 right-1/4 transform translate-x-1/2 -translate-y-1/2 rotate-90">
              <div className="text-white font-bold text-2xl tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" style={{
                textShadow: '0 0 20px rgba(248, 113, 113, 0.8), 0 0 40px rgba(239, 68, 68, 0.6)'
              }}>
                DARE
              </div>
            </div>
          </div>

          {/* Center Circle with Gradient */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 shadow-2xl flex items-center justify-center border-4 border-white">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>

          {/* Dividing Line */}
          <div className="absolute top-0 left-1/2 w-1 h-full bg-white/50 transform -translate-x-1/2 shadow-lg" />

          {/* Animated Particles */}
          {isSpinning && (
            <>
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-300 rounded-full animate-ping" />
              <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-red-300 rounded-full animate-ping" style={{ animationDelay: '0.2s' }} />
              <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }} />
              <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-red-400 rounded-full animate-ping" style={{ animationDelay: '0.6s' }} />
              <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-blue-200 rounded-full animate-ping" style={{ animationDelay: '0.8s' }} />
              <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-red-200 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
            </>
          )}
        </div>

        {/* Pointer Arrow */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="relative">
            <div className="w-0 h-0 border-l-[16px] border-r-[16px] border-t-[24px] border-l-transparent border-r-transparent border-t-yellow-400 drop-shadow-lg" />
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[18px] border-l-transparent border-r-transparent border-t-yellow-300" />
          </div>
        </div>

        {/* Decorative Corner Elements with matching colors */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl-lg" />
        <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-red-400 rounded-tr-lg" />
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-lg" />
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-red-500 rounded-br-lg" />
      </div>

      {/* Spin Button */}
      <Button
        onClick={handleSpin}
        disabled={isSpinning}
        className="relative px-10 py-6 text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden group"
      >
        <span className="relative z-10 flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
          {isSpinning ? 'Spinning...' : 'Spin the Wheel!'}
          <Sparkles className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
        </span>
        
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        
        {/* Shimmer Effect */}
        {!isSpinning && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        )}
      </Button>

      {/* Fairness Indicator */}
      <div className="text-center">
        <p className="text-sm text-gray-400 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          50/50 Fair Selection Algorithm
        </p>
      </div>
    </div>
  );
}