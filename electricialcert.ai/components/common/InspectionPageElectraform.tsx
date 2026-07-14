import React, { useState } from 'react';
import type { Certificate, CircuitBreaker, CertificateSection } from '../../types';
import { getSectionsForCertificate } from '../../services/certificateSectionsElectraform';
import { Icon } from './Icon';
import { cssVar } from '../../styles/theme';
import { BoardInspectorSection } from '../inspection/BoardInspectorSection';
import { InteractiveChatSection } from './InteractiveChatSection';
import { SectionPlaceholder } from './SectionPlaceholder';
import { PermissionsPrompt } from './PermissionsPrompt';

// Import all section components
import { ClientDetailsElectraform } from '../certificate-sections/ClientDetailsElectraform';
import { InstallationDetailsElectraform } from '../certificate-sections/InstallationDetailsElectraform';
import { SupplyCharacteristicsElectraform } from '../certificate-sections/SupplyCharacteristicsElectraform';
import { CircuitTestResultsElectraform } from '../certificate-sections/CircuitTestResultsElectraform';
import { EICRObservationsElectraform } from '../certificate-sections/EICRObservationsElectraform';
import { DeclarationElectraform } from '../certificate-sections/DeclarationElectraform';
import { InspectionScheduleElectraform } from '../certificate-sections/InspectionScheduleElectraform';
import { TestResultsSection } from '../certificate-sections/TestResultsSection';
import { CircuitDetailsAdvanced } from '../certificate-sections/CircuitDetailsAdvanced';

interface InspectionPageElectraformProps {
  certificateData: Certificate;
  onSetBreakers: (breakers: CircuitBreaker[]) => void;
  onUpdateBreakers: (newBreakers: CircuitBreaker[]) => void;
  onUpdateSectionData: (sectionId: string, data: any) => void;
  onSave: () => void;
}

export const InspectionPageElectraform: React.FC<InspectionPageElectraformProps> = ({
  certificateData,
  onSetBreakers,
  onUpdateBreakers,
  onUpdateSectionData,
  onSave,
}) => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [showPermissionsPrompt, setShowPermissionsPrompt] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, any>>({});
  
  const sections = getSectionsForCertificate(certificateData.certificateType);
  const currentSection = sections[currentSectionIndex];
  
  const handlePermissionsGranted = () => {
    setShowPermissionsPrompt(false);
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

  const handleFieldUpdate = (updates: Record<string, any>) => {
    onUpdateSectionData(currentSection.id, updates);
  };

  const handleRequestAISuggestion = (field: string) => {
    // Placeholder for AI suggestion functionality
    console.log('AI suggestion requested for field:', field);
  };

  const renderSectionComponent = (section: CertificateSection) => {
    const commonProps = {
      certificate: certificateData,
      onFieldUpdate: handleFieldUpdate,
      errors: errors,
      aiSuggestions: aiSuggestions,
      onRequestAISuggestion: handleRequestAISuggestion,
    };

    switch (section.component) {
      case 'ClientDetailsSection':
        return <ClientDetailsElectraform {...commonProps} />;
      
      case 'InstallationDetailsElectraform':
        return <InstallationDetailsElectraform {...commonProps} />;
      
      case 'SupplyCharacteristicsSection':
        return <SupplyCharacteristicsElectraform {...commonProps} />;
      
      case 'CircuitTestResultsSection':
        return <CircuitTestResultsElectraform {...commonProps} />;
      
      case 'EICRObservationsElectraform':
        return <EICRObservationsElectraform {...commonProps} />;
      
      case 'DeclarationSection':
        return <DeclarationElectraform {...commonProps} />;
      
      case 'TestResultsSection':
        return <TestResultsSection {...commonProps} />;
      
      case 'CircuitDetailsAdvanced':
        return <CircuitDetailsAdvanced {...commonProps} />;
      
      case 'BoardInspectorSection':
        return (
          <BoardInspectorSection
            breakers={certificateData.breakers}
            onSetBreakers={onSetBreakers}
            onUpdateBreakers={onUpdateBreakers}
          />
        );
        
      case 'InteractiveChatSection':
        return (
          <InteractiveChatSection 
            section={section} 
            data={certificateData.sectionData?.[section.id] || {}}
            onUpdateData={(data) => onUpdateSectionData(section.id, data)}
          />
        );
        
      case 'InspectionScheduleSection':
        return <InspectionScheduleElectraform {...commonProps} />;
        
      case 'DesignerDetailsSection':
      case 'MinorWorksDetailsSection':
      case 'CircuitDetailsSection':
      case 'SiteDetailsSection':
      case 'PATApplianceList':
      case 'PATSummarySection':
      case 'EmergencyLightingSystemSection':
      case 'LuminaireScheduleSection':
      case 'EmergencyLightingTestResults':
      case 'FireAlarmSystemSection':
      case 'FireAlarmZoneSection':
      case 'FireAlarmTestResults':
      case 'Placeholder':
      default:
        return <SectionPlaceholder section={section} />;
    }
  };

  if (showPermissionsPrompt) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 flex-grow flex items-center justify-center">
        <PermissionsPrompt onPermissionsGranted={handlePermissionsGranted} />
      </div>
    );
  }
  
  return (
    <div className="electraform-inspection-page">
      <div className="page-header" style={{ 
        backgroundColor: '#2018a3', 
        color: 'white', 
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>
          {certificateData.certificateType} - {certificateData.certificateNumber || 'Draft'}
        </h1>
      </div>

      <div className="page-content" style={{ display: 'flex', gap: '20px', padding: '0 20px' }}>
        {/* Left Sidebar - Navigation */}
        <aside style={{ 
          width: '250px', 
          backgroundColor: '#f8f9fa', 
          border: '1px solid #dee2e6',
          borderRadius: '8px',
          padding: '20px'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Sections</h2>
          <nav>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {sections.map((section, index) => (
                <li key={section.id} style={{ marginBottom: '8px' }}>
                  <button
                    onClick={() => setCurrentSectionIndex(index)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 15px',
                      border: 'none',
                      borderRadius: '6px',
                      backgroundColor: index === currentSectionIndex ? cssVar.primary : 'transparent',
                      color: index === currentSectionIndex ? 'white' : '#333',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <span style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: index < currentSectionIndex ? '#28a745' : index === currentSectionIndex ? '#fff' : '#6c757d',
                      color: index < currentSectionIndex ? '#fff' : index === currentSectionIndex ? cssVar.primary : '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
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
        <main style={{ flex: 1 }}>
          <div style={{ 
            backgroundColor: 'white', 
            border: '1px solid #dee2e6',
            borderRadius: '8px',
            minHeight: '500px',
            marginBottom: '20px'
          }}>
            {renderSectionComponent(currentSection)}
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '20px 0'
          }}>
            <button
              onClick={goToPreviousSection}
              disabled={currentSectionIndex === 0}
              style={{
                padding: '10px 20px',
                backgroundColor: currentSectionIndex === 0 ? '#6c757d' : '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: currentSectionIndex === 0 ? 'not-allowed' : 'pointer',
                opacity: currentSectionIndex === 0 ? 0.5 : 1,
                fontSize: '16px',
                fontWeight: '500'
              }}
            >
              ← Previous Section
            </button>
            
            {currentSectionIndex === sections.length - 1 ? (
              <button 
                onClick={onSave} 
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <span>✓</span>
                Complete & Save Certificate
              </button>
            ) : (
              <button
                onClick={goToNextSection}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                Next Section →
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};