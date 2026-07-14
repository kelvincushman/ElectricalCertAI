
import React, { useEffect } from 'react';
import { Icon } from './common/Icon';

interface AIAssistantProps {
  message: string | null;
  isLoading: boolean;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ message, isLoading }) => {
  // Voice functionality moved to LiveKit Voice Assistant
  const speak = (text: string) => {
    console.log('Voice functionality moved to LiveKit Voice Assistant');
  };

  useEffect(() => {
    if (message && !isLoading) {
      speak(message);
    }
  }, [message, isLoading]);

  if (!message && !isLoading) {
    return (
        <div className="flex items-center justify-center p-4 bg-brand-surface rounded-lg text-brand-text-dim italic">
            <p>AI Assistant is ready.</p>
        </div>
    );
  }

  return (
    <div className="flex items-start space-x-4 p-4 bg-brand-surface rounded-lg min-h-[80px]">
      <div className="flex-shrink-0">
        <Icon icon="bolt" className={`w-8 h-8 ${isLoading ? 'text-yellow-400 animate-pulse' : 'text-brand-primary'}`} />
      </div>
      <div className="flex-grow pt-1">
        <p className={`text-brand-text ${isLoading ? 'italic text-brand-text-dim' : ''}`}>
          {isLoading ? "Thinking..." : message}
        </p>
      </div>
    </div>
  );
};
