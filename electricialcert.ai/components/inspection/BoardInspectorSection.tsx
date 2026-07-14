
import React, { useState } from 'react';
import type { CircuitBreaker } from '../../types';
import { PhotoProcessor } from '../PhotoProcessor';
import { VideoProcessor } from '../VideoProcessor';
import { ResultsDisplay } from '../ResultsDisplay';
import { Icon } from '../common/Icon';

interface BoardInspectorSectionProps {
  breakers: CircuitBreaker[];
  onSetBreakers: (breakers: CircuitBreaker[]) => void;
  onUpdateBreakers: (breakers: CircuitBreaker[]) => void;
}

type InputMode = 'photo' | 'video' | 'chat';

const TabButton: React.FC<{
    icon: 'camera' | 'video' | 'aiChat';
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-3 p-4 text-lg font-semibold border-b-4 transition-colors
        ${isActive
          ? 'text-brand-primary border-brand-primary'
          : 'text-brand-text-dim border-transparent hover:text-white hover:bg-gray-800'
        }`}
    >
      <Icon icon={icon} className="w-6 h-6" />
      <span>{label}</span>
    </button>
);


export const BoardInspectorSection: React.FC<BoardInspectorSectionProps> = ({
  breakers,
  onSetBreakers,
  onUpdateBreakers,
}) => {
  const [mode, setMode] = useState<InputMode>('photo');
  const [isLoading, setIsLoading] = useState(false);

  const renderInputComponent = () => {
    switch (mode) {
      case 'photo':
        return (
          <PhotoProcessor
            onAnalysisComplete={onSetBreakers}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        );
      case 'video':
        return (
          <VideoProcessor
            breakers={breakers}
            onBreakersUpdate={onUpdateBreakers}
            isParentLoading={isLoading}
            setParentLoading={setIsLoading}
          />
        );
      case 'chat':
        return (
           <div className="p-4 text-center bg-gray-800 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Manual Entry with Sparky</h3>
                <p className="text-brand-text-dim">This feature is coming soon! You'll be able to tell Sparky the circuit details conversationally.</p>
                {/* A full chat component like AskSparky could be integrated here */}
           </div>
        );
    }
  };

  return (
    <div className="space-y-6">
       <div>
            <h2 className="text-3xl font-bold text-brand-text mb-1">Schedule of Test Results</h2>
            <p className="text-lg text-brand-text-dim">Use your preferred method to capture the details from the distribution board.</p>
       </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
            <div className="flex w-full bg-brand-surface rounded-t-lg border-b-2 border-gray-600 overflow-hidden">
                <TabButton icon="camera" label="Photo" isActive={mode === 'photo'} onClick={() => setMode('photo')} />
                <TabButton icon="video" label="Video" isActive={mode === 'video'} onClick={() => setMode('video')} />
                <TabButton icon="aiChat" label="Chat" isActive={mode === 'chat'} onClick={() => setMode('chat')} />
            </div>
            <div className="bg-gray-800 p-4 rounded-b-lg">
                 {renderInputComponent()}
            </div>
        </div>
        <div className="flex flex-col">
          <ResultsDisplay breakers={breakers} />
        </div>
      </div>
    </div>
  );
};