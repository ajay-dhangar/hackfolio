import { useEffect, useState } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const [messages, setMessages] = useState<string[]>([]);

  const bootSequence = [
    'INITIALIZING SECURE CONNECTION...',
    'BYPASSING FIREWALL...',
    'LOADING ENCRYPTION PROTOCOLS...',
    'ESTABLISHING ROOT ACCESS...',
    'DECRYPTING USER DATA...',
    'SYSTEM READY.',
    'ACCESS GRANTED.'
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < bootSequence.length) {
        setMessages(prev => [...prev, bootSequence[index]]);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 350);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className="font-mono text-green-500 text-sm md:text-base space-y-2">
        {messages.map((msg, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-green-500">[{new Date().toLocaleTimeString()}]</span>
            <span>{msg}</span>
            {i === messages.length - 1 && (
              <span className="animate-pulse">▊</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
