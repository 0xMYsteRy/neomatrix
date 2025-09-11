import { useState } from 'react';

interface MatrixPillChoiceProps {
  onPillChoice: (pill: 'red' | 'blue') => void;
  selectedPill: 'red' | 'blue';
}

export default function MatrixPillChoice({ onPillChoice, selectedPill }: MatrixPillChoiceProps) {
  const [hoveredPill, setHoveredPill] = useState<'red' | 'blue' | null>(null);

  return (
    <div className="flex flex-col items-center space-y-6 mb-8">
      <div className="text-center space-y-2">
        <div className="matrix-text text-lg">
          This is your last chance. After this, there is no going back.
        </div>
        <div className="text-sm opacity-80">
          Choose your reality...
        </div>
      </div>
      
      <div className="flex items-center space-x-8">
        {/* Blue Pill */}
        <div className="flex flex-col items-center space-y-3">
          <button
            className={`pill-button blue-pill transform transition-all duration-500 ${
              selectedPill === 'blue' ? 'scale-110 shadow-blue' : ''
            } ${hoveredPill === 'blue' ? 'scale-105' : ''}`}
            onClick={() => onPillChoice('blue')}
            onMouseEnter={() => setHoveredPill('blue')}
            onMouseLeave={() => setHoveredPill(null)}
            data-testid="button-blue-pill"
          >
            <div className="pill-inner blue-pill-inner"></div>
          </button>
          <div className="text-center">
            <div className="text-blue-400 font-bold">Blue Pill</div>
            <div className="text-xs opacity-60">Stay in the Matrix</div>
            <div className="text-xs opacity-60">Professional View</div>
          </div>
        </div>

        <div className="matrix-text text-2xl animate-pulse">VS</div>

        {/* Red Pill */}
        <div className="flex flex-col items-center space-y-3">
          <button
            className={`pill-button red-pill transform transition-all duration-500 ${
              selectedPill === 'red' ? 'scale-110 shadow-red' : ''
            } ${hoveredPill === 'red' ? 'scale-105' : ''}`}
            onClick={() => onPillChoice('red')}
            onMouseEnter={() => setHoveredPill('red')}
            onMouseLeave={() => setHoveredPill(null)}
            data-testid="button-red-pill"
          >
            <div className="pill-inner red-pill-inner"></div>
          </button>
          <div className="text-center">
            <div className="text-red-400 font-bold">Red Pill</div>
            <div className="text-xs opacity-60">See the Truth</div>
            <div className="text-xs opacity-60">Hacker View</div>
          </div>
        </div>
      </div>
      
      {hoveredPill && (
        <div className="text-center text-sm animate-fade-in">
          {hoveredPill === 'blue' && (
            <div className="text-blue-400">
              "The story ends, you wake up in your bed and believe whatever you want to believe."
            </div>
          )}
          {hoveredPill === 'red' && (
            <div className="text-red-400">
              "You stay in Wonderland, and I show you how deep the rabbit hole goes."
            </div>
          )}
        </div>
      )}
    </div>
  );
}