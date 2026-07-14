import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { langflowService } from '../services/langflowService';
import { 
  CertificateType, 
  CertificateBase, 
  CertificateSection,
  certificateTemplates
} from '../types/certificates';
import './MobileCertificateEditor.css';

// Import section components
import { ClientDetailsSection } from './certificate-sections/ClientDetailsSection';
import { InstallationDetailsSection } from './certificate-sections/InstallationDetailsSection';
import { SupplyCharacteristicsSection } from './certificate-sections/SupplyCharacteristicsSection';
import { ObservationsSection } from './certificate-sections/ObservationsSection';
import { TestResultsSection } from './certificate-sections/TestResultsSection';
import { DeclarationSection } from './certificate-sections/DeclarationSection';

interface MobileCertificateEditorProps {
  certificateType?: CertificateType;
}

export const MobileCertificateEditor: React.FC<MobileCertificateEditorProps> = ({ certificateType }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [certificate, setCertificate] = useState<CertificateBase | null>(null);
  const [currentSection, setCurrentSection] = useState<CertificateSection>('client_details');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, any>>({});
  const [showMenu, setShowMenu] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [pendingChanges, setPendingChanges] = useState(false);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load certificate data
  useEffect(() => {
    if (id && id !== 'new') {
      loadCertificate();
    } else if (certificateType) {
      // Create new certificate
      const newCert = {
        ...certificateTemplates[certificateType],
        certificate_no: generateCertificateNumber(),
        client_name: '',
        client_address: '',
        installation_address: '',
        inspector_name: '',
        inspection_date: new Date().toISOString().split('T')[0],
      } as CertificateBase;
      
      setCertificate(newCert);
      // Save to local storage for offline support
      localStorage.setItem('draft_certificate', JSON.stringify(newCert));
      setLoading(false);
    }
  }, [id, certificateType]);

  // Auto-save to local storage
  useEffect(() => {
    if (certificate && !loading) {
      const timeoutId = setTimeout(() => {
        localStorage.setItem('draft_certificate', JSON.stringify(certificate));
        setPendingChanges(true);
      }, 1000);

      return () => clearTimeout(timeoutId);
    }
  }, [certificate, loading]);

  const loadCertificate = async () => {
    try {
      // Try to load from server
      if (!isOffline) {
        const { data, error } = await supabase
          .from('certificates')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setCertificate(data);
        localStorage.setItem(`certificate_${id}`, JSON.stringify(data));
      } else {
        // Load from local storage if offline
        const cached = localStorage.getItem(`certificate_${id}`);
        if (cached) {
          setCertificate(JSON.parse(cached));
        }
      }
    } catch (error) {
      console.error('Error loading certificate:', error);
      // Try local storage as fallback
      const cached = localStorage.getItem(`certificate_${id}`);
      if (cached) {
        setCertificate(JSON.parse(cached));
      }
    } finally {
      setLoading(false);
    }
  };

  const generateCertificateNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${year}${month}-${random}`;
  };

  const handleFieldUpdate = (updates: Record<string, any>) => {
    if (!certificate) return;
    
    setCertificate(prev => ({
      ...prev!,
      ...updates
    }));

    // Clear errors for updated fields
    const newErrors = { ...errors };
    Object.keys(updates).forEach(key => {
      delete newErrors[key];
    });
    setErrors(newErrors);
  };

  const handleSave = async (asDraft = true) => {
    if (!certificate) return;

    setSaving(true);
    
    try {
      const dataToSave = {
        ...certificate,
        status: asDraft ? 'draft' : certificate.status,
        modified_date: new Date().toISOString(),
      };

      if (!isOffline) {
        if (id && id !== 'new') {
          // Update existing
          const { error } = await supabase
            .from('certificates')
            .update(dataToSave)
            .eq('id', id);

          if (error) throw error;
        } else {
          // Insert new
          const { data, error } = await supabase
            .from('certificates')
            .insert(dataToSave)
            .select()
            .single();

          if (error) throw error;
          
          // Navigate to edit the newly created certificate
          navigate(`/certificate/${data.id}`, { replace: true });
        }
        
        setPendingChanges(false);
        // Update local storage
        localStorage.setItem(`certificate_${id}`, JSON.stringify(dataToSave));
      } else {
        // Save to local storage when offline
        localStorage.setItem(`pending_certificate_${id || 'new'}`, JSON.stringify(dataToSave));
        alert('Saved locally. Will sync when online.');
      }
    } catch (error) {
      console.error('Error saving certificate:', error);
      // Save to local storage as fallback
      localStorage.setItem(`pending_certificate_${id || 'new'}`, JSON.stringify(certificate));
      alert('Saved locally due to connection error.');
    } finally {
      setSaving(false);
    }
  };

  const getSectionComponent = () => {
    if (!certificate) return null;

    const commonProps = {
      certificate,
      onFieldUpdate: handleFieldUpdate,
      errors,
      aiSuggestions,
      onRequestAISuggestion: handleAISuggestion,
    };

    switch (currentSection) {
      case 'client_details':
        return <ClientDetailsSection {...commonProps} />;
      case 'installation_details':
        return <InstallationDetailsSection {...commonProps} />;
      case 'supply_characteristics':
        return certificate.type !== 'MW' ? 
          <SupplyCharacteristicsSection {...commonProps} /> : null;
      case 'observations':
        return certificate.type === 'EICR' ? 
          <ObservationsSection {...commonProps} certificate={certificate as any} /> : null;
      case 'test_results':
        return <TestResultsSection {...commonProps} />;
      case 'declaration':
        return <DeclarationSection {...commonProps} />;
      default:
        return null;
    }
  };

  const getSections = (): CertificateSection[] => {
    if (!certificate) return [];

    const baseSections: CertificateSection[] = [
      'client_details',
      'installation_details',
    ];

    if (certificate.type !== 'MW') {
      baseSections.push('supply_characteristics');
    }

    if (certificate.type === 'EICR') {
      baseSections.push('observations');
    }

    baseSections.push('test_results', 'declaration');

    return baseSections;
  };

  const handleAISuggestion = async (fieldName: string) => {
    if (!certificate || isOffline) return;

    const suggestions = await langflowService.getFieldSuggestions(
      certificate.type,
      fieldName,
      (certificate as any)[fieldName] || '',
      certificate
    );

    if (suggestions.length > 0) {
      setAiSuggestions(prev => ({
        ...prev,
        [fieldName]: suggestions
      }));
    }
  };

  if (loading) {
    return (
      <div className="mobile-loading">
        <div className="loading-spinner"></div>
        <p>Loading certificate...</p>
      </div>
    );
  }

  if (!certificate) {
    return <div className="mobile-error">Certificate not found</div>;
  }

  const sections = getSections();
  const currentIndex = sections.indexOf(currentSection);
  const progress = ((currentIndex + 1) / sections.length) * 100;

  return (
    <div className="mobile-certificate-editor">
      {/* Mobile Header */}
      <div className="mobile-header">
        <button 
          className="menu-toggle"
          onClick={() => setShowMenu(!showMenu)}
        >
          ☰
        </button>
        
        <div className="header-title">
          <h1>
            {certificate.type === 'EICR' && 'EICR'}
            {certificate.type === 'MW' && 'Minor Works'}
            {certificate.type === 'EIC' && 'EIC'}
          </h1>
          <span className="cert-number">{certificate.certificate_no}</span>
        </div>

        <button 
          className="save-btn"
          onClick={() => handleSave(true)}
          disabled={saving}
        >
          {saving ? '...' : 'Save'}
        </button>
      </div>

      {/* Offline indicator */}
      {isOffline && (
        <div className="offline-indicator">
          <span>📵 Offline Mode</span>
        </div>
      )}

      {/* Progress bar */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="mobile-menu-overlay" onClick={() => setShowMenu(false)}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <h3>Sections</h3>
            {sections.map((section, index) => (
              <button
                key={section}
                className={`menu-item ${currentSection === section ? 'active' : ''}`}
                onClick={() => {
                  setCurrentSection(section);
                  setShowMenu(false);
                }}
              >
                <span className="menu-number">{index + 1}</span>
                <span className="menu-label">
                  {section.replace(/_/g, ' ').charAt(0).toUpperCase() + section.slice(1).replace(/_/g, ' ')}
                </span>
                {Object.keys(errors).some(key => key.startsWith(section)) && (
                  <span className="error-indicator">!</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Section Content */}
      <div className="mobile-content">
        <div className="section-name">
          {currentSection.replace(/_/g, ' ').toUpperCase()}
        </div>
        
        {getSectionComponent()}
      </div>

      {/* Mobile Navigation */}
      <div className="mobile-nav">
        <button
          className="nav-btn prev"
          onClick={() => setCurrentSection(sections[currentIndex - 1])}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>
        
        <span className="nav-indicator">
          {currentIndex + 1} of {sections.length}
        </span>

        <button
          className="nav-btn next"
          onClick={() => {
            if (currentIndex === sections.length - 1) {
              handleSave(false);
            } else {
              setCurrentSection(sections[currentIndex + 1]);
            }
          }}
        >
          {currentIndex === sections.length - 1 ? 'Complete' : 'Next →'}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button 
          className="action-btn"
          onClick={() => navigate(`/certificate/${id || 'preview'}/preview`)}
        >
          👁 Preview
        </button>
        <button 
          className="action-btn"
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.capture = 'environment';
            input.onchange = (e) => {
              const file = (e.target as HTMLInputElement).files?.[0];
              if (file) {
                // Handle image capture
                console.log('Image captured:', file);
              }
            };
            input.click();
          }}
        >
          📷 Photo
        </button>
        {pendingChanges && (
          <span className="pending-indicator">• Unsaved</span>
        )}
      </div>

    </div>
  );
};