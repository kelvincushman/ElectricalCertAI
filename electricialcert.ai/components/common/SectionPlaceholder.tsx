import React from 'react';
import { Icon } from './Icon';
import type { CertificateSection } from '../../types';

interface SectionPlaceholderProps {
  section: CertificateSection;
}

export const SectionPlaceholder: React.FC<SectionPlaceholderProps> = ({ section }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
        <Icon icon="settings" className="w-24 h-24 text-gray-600 animate-spin-slow mb-6" />
        <h2 className="text-3xl font-bold text-brand-text mb-2">{section.title}</h2>
        <p className="text-lg text-brand-text-dim mb-4 max-w-md">{section.description}</p>
        <p className="text-xl font-semibold text-yellow-400">This section is under construction.</p>
        <style>{`
            .animate-spin-slow {
                animation: spin 3s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `}</style>
    </div>
  );
};