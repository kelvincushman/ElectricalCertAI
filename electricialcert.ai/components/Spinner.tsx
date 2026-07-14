
import React from 'react';

export const Spinner: React.FC<{ text?: string }> = ({ text = "Analyzing..." }) => {
    return (
        <div className="flex flex-col items-center justify-center space-y-2">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
            <p className="text-brand-text-dim">{text}</p>
        </div>
    );
};
