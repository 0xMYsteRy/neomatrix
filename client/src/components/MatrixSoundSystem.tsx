import { useCallback } from 'react';

// Matrix movie quotes for different interactions
export const MATRIX_QUOTES = {
  neo: [
    "I know kung fu.",
    "There is no spoon.",
    "I'm not afraid anymore.",
    "My name... is Neo.",
    "The Matrix cannot tell me who I am."
  ],
  morpheus: [
    "Welcome to the real world.",
    "Unfortunately, no one can be told what the Matrix is. You have to see it for yourself.",
    "What is real? How do you define real?",
    "There's a difference between knowing the path and walking the path.",
    "You have to let it all go, Neo. Fear, doubt, and disbelief. Free your mind."
  ],
  agents: [
    "Mr. Anderson...",
    "The Matrix is more real than this world.",
    "You hear that Mr. Anderson? That is the sound of inevitability.",
    "We're willing to wipe the slate clean, give you a fresh start.",
    "Never send a human to do a machine's job."
  ],
  system: [
    "System breach detected.",
    "Access granted.",
    "Neural interface connected.",
    "Reality.exe has stopped working.",
    "Uploading consciousness..."
  ]
};

interface MatrixSoundSystemProps {
  enabled?: boolean;
}

export function useMatrixSounds({ enabled = true }: MatrixSoundSystemProps = {}) {
  
  // Simulate sound effects with console logs and visual feedback
  const playSound = useCallback((soundType: 'click' | 'hover' | 'glitch' | 'access' | 'error') => {
    if (!enabled) return;
    
    // In a real implementation, this would play actual audio files
    // For now, we'll use visual feedback and console logging
    console.log(`🔊 Matrix Sound: ${soundType}`);
    
    // Create a brief visual pulse effect
    const body = document.body;
    body.style.filter = 'brightness(1.1)';
    setTimeout(() => {
      body.style.filter = '';
    }, 100);
  }, [enabled]);

  const getRandomQuote = useCallback((category: keyof typeof MATRIX_QUOTES) => {
    const quotes = MATRIX_QUOTES[category];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }, []);

  const playHoverEffect = useCallback((category: keyof typeof MATRIX_QUOTES = 'system') => {
    playSound('hover');
    return getRandomQuote(category);
  }, [playSound, getRandomQuote]);

  const playClickEffect = useCallback((category: keyof typeof MATRIX_QUOTES = 'system') => {
    playSound('click');
    return getRandomQuote(category);
  }, [playSound, getRandomQuote]);

  return {
    playSound,
    getRandomQuote,
    playHoverEffect,
    playClickEffect
  };
}

export default function MatrixSoundSystem({ enabled = true }: MatrixSoundSystemProps) {
  return null; // This is a hook-only component
}