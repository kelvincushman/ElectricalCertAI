import React from 'react';
import { Icon } from './common/Icon';

interface DemoModeProps {
  onEnterDemo: () => void;
}

export const DemoMode: React.FC<DemoModeProps> = ({ onEnterDemo }) => {
  return (
    <div className="mt-6 p-4 bg-yellow-900/30 border border-yellow-600 rounded-lg">
      <div className="flex items-center mb-3">
        <Icon icon="bolt" className="w-5 h-5 text-yellow-400 mr-2" />
        <h3 className="text-yellow-200 font-semibold">Demo Mode Available</h3>
      </div>
      <p className="text-yellow-200 text-sm mb-4">
        Want to explore the app while setting up your credentials? Try demo mode!
      </p>
      <button
        onClick={onEnterDemo}
        className="w-full py-2 px-4 bg-yellow-600 hover:bg-yellow-500 text-white rounded-md transition-colors font-medium"
      >
        Enter Demo Mode
      </button>
      <p className="text-xs text-yellow-300 mt-2 text-center">
        Demo mode lets you explore the interface without authentication
      </p>
    </div>
  );
};
