import { ReactNode } from 'react';

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalWindow({ title = 'neo@matrix:~$', children, className = '' }: TerminalWindowProps) {
  return (
    <div className={`terminal-window rounded-lg p-6 mb-8 ${className}`}>
      <div className="flex items-center mb-4">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-matrix-green"></div>
        </div>
        <div className="flex-1 text-center">
          <span className="matrix-text text-sm md:text-base">{title}</span>
        </div>
      </div>
      <div className="text-sm md:text-base">
        {children}
      </div>
    </div>
  );
}
