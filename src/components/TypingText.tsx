import { useEffect, useState } from 'react';

interface TypingTextProps {
  text: string;
  delay?: number;
  onComplete?: () => void;
}

export function TypingText({ text, delay = 50, onComplete }: TypingTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);

      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, delay, onComplete]);

  return (
    <>
      {displayText}
      {currentIndex < text.length && <span className="animate-pulse">▊</span>}
    </>
  );
}
