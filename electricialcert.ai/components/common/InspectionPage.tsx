

import React, { useState } from 'react';
import type { Certificate, CircuitBreaker, CertificateSection } from '../../types';
import { getSectionsForCertificate } from '../../services/certificateSections';
import { Icon } from './Icon';
import { BoardInspectorSection } from '../inspection/BoardInspectorSection';
import { InteractiveChatSection } from './InteractiveChatSection';
import { SectionPlaceholder } from './SectionPlaceholder';
import { PermissionsPrompt } from './PermissionsPrompt';

interface InspectionPageProps {
  certificateData: Certificate;
  onSetBreakers: (breakers: CircuitBreaker[]) => void;
  onUpdateBreakers: (newBreakers: CircuitBreaker[]) => void;
  onUpdateSectionData: (sectionId: string, data: any) => void;
  onSave: () => void;
}

export const InspectionPage: React.FC<InspectionPageProps> = ({
  certificateData,
  onSetBreakers,
  onUpdateBreakers,
  onUpdateSectionData,
  onSave,
}) => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  // Using state only to trigger re-render when permissions are granted
  const [showPermissionsPrompt, setShowPermissionsPrompt] = useState(true);
  
  const sections = getSectionsForCertificate(certificateData.certificateType);
  const currentSection = sections[currentSectionIndex];
  
  // Handle permissions being granted
  const handlePermissionsGranted = () => {
    console.log('Voice and audio permissions have been granted');
    setShowPermissionsPrompt(false);
    
    // Play a brief confirmation sound to verify audio works
    try {
      const audio = new Audio('/sounds/permission-granted.mp3');
      audio.volume = 0.5;
      audio.play().catch(err => console.warn('Could not play confirmation sound:', err));
    } catch (err) {
      console.warn('Error playing confirmation sound:', err);
    }
  };

  const goToNextSection = () => {
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    }
  };

  const goToPreviousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const renderSectionComponent = (section: CertificateSection) => {
    switch (section.component) {
      case 'BoardInspectorSection':
        return (
          <BoardInspectorSection
            breakers={certificateData.breakers}
            onSetBreakers={onSetBreakers}
            onUpdateBreakers={onUpdateBreakers}
          />
        );
      case 'InteractiveChatSection':
         return <InteractiveChatSection 
                    section={section} 
                    data={certificateData.sectionData?.[section.id] || {}}
                    onUpdateData={(data) => onUpdateSectionData(section.id, data)}
                />;
      case 'Placeholder':
      default:
        return <SectionPlaceholder section={section} />;
    }
  };

  // Show the permissions prompt if needed
  if (showPermissionsPrompt) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 flex-grow flex items-center justify-center">
        <PermissionsPrompt onPermissionsGranted={handlePermissionsGranted} />
      </div>
    );
  }
  
  return (
    <div className="w-full max-w-7xl mx-auto p-4 flex flex-col lg:flex-row gap-8 flex-grow">
      {/* Left Sidebar - Navigation */}
      <aside className="w-full lg:w-1/4 bg-brand-surface p-6 rounded-xl shadow-lg lg:self-start lg:sticky lg:top-24">
        <div className="flex items-center gap-3 mb-6">
            <Icon icon="list-check" className="w-8 h-8 text-brand-primary" />
            <h2 className="text-2xl font-bold">Inspection Sections</h2>
        </div>
        <nav>
          <ul className="space-y-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <button
                  onClick={() => setCurrentSectionIndex(index)}
                  className={`w-full text-left p-3 rounded-md transition-colors text-lg flex items-center gap-3
                    ${index === currentSectionIndex
                      ? 'bg-brand-primary text-white font-bold'
                      : 'hover:bg-gray-700 text-brand-text-dim'
                    }
                    ${index < currentSectionIndex ? 'text-brand-text' : ''}
                  `}
                >
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${index <= currentSectionIndex ? 'bg-green-500 text-white' : 'bg-gray-600'}`}>
                    {index < currentSectionIndex ? '✓' : index + 1}
                  </span>
                  {section.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Right Content - Section Details */}
      <main className="w-full lg:w-3/4 flex flex-col">
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg mb-6 flex-grow flex flex-col">
            {renderSectionComponent(currentSection)}
        </div>
        <div className="flex justify-between items-center">
          <button
            onClick={goToPreviousSection}
            disabled={currentSectionIndex === 0}
            className="px-6 py-3 bg-gray-600 hover:bg-gray-500 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold"
          >
            Previous Section
          </button>
          {currentSectionIndex === sections.length - 1 ? (
             <button onClick={onSave} className="px-8 py-4 bg-green-600 hover:bg-green-700 rounded-md transition-colors font-bold text-xl flex items-center gap-2">
                <Icon icon="check" className="w-6 h-6" />
                Complete & Save Certificate
             </button>
          ) : (
            <button
                onClick={goToNextSection}
                className="px-6 py-3 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors font-bold"
            >
                Next Section
            </button>
          )}
        </div>
      </main>
    </div>
  );
};