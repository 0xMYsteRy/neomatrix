import { useState, useEffect } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
  dataText?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function GlitchText({ children, className = '', dataText, onMouseEnter, onMouseLeave }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`glitch-text ${className} ${isGlitching ? 'animate-glitch' : ''}`}
      data-text={dataText || children}
      onMouseEnter={() => {
        setIsGlitching(true);
        onMouseEnter?.();
      }}
      onMouseLeave={() => {
        setIsGlitching(false);
        onMouseLeave?.();
      }}
    >
      {children}
    </div>
  );
}
