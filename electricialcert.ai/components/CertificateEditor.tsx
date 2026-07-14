import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../services/apiClient';
import { langflowService } from '../services/langflowService';
import { certificateDataService } from '../services/certificateDataService';
import { subscriptionService } from '../services/subscriptionService';
import { 
  CertificateType, 
  CertificateBase, 
  EICRCertificate, 
  MinorWorksCertificate, 
  EICCertificate,
  EICSCertificate,
  EDNCertificate,
  MW3Certificate,
  SCCCertificate,
  EVCRCertificate,
  CertificateSection,
  certificateTemplates
} from '../types/certificates';
import './CertificateEditor.css';

// Import section components
import { ClientDetailsSection } from './certificate-sections/ClientDetailsSection';
import { ClientDetailsSectionElectraform } from './certificate-sections/ClientDetailsSectionElectraform';
import { InstallationDetailsSection } from './certificate-sections/InstallationDetailsSection';
import { InstallationDetailsElectraform } from './certificate-sections/InstallationDetailsElectraform';
import { SupplyCharacteristicsSection } from './certificate-sections/SupplyCharacteristicsSection';
import { SupplyCharacteristicsElectraform } from './certificate-sections/SupplyCharacteristicsElectraform';
import { EICRObservationsSection } from './certificate-sections/EICRObservationsSection';
import { EICRObservationsElectraform } from './certificate-sections/EICRObservationsElectraform';
import { TestResultsSection } from './certificate-sections/TestResultsSection';
import { TestResultsSectionEnhanced } from './certificate-sections/TestResultsSectionEnhanced';
import { CircuitTestResultsElectraform } from './certificate-sections/CircuitTestResultsElectraform';
import { DeclarationSection } from './certificate-sections/DeclarationSection';
import { DeclarationElectraform } from './certificate-sections/DeclarationElectraform';
import { InspectionScheduleElectraform } from './certificate-sections/InspectionScheduleElectraform';
import { DesignerDetailsElectraform } from './certificate-sections/DesignerDetailsElectraform';
import { DangerDetailsSection } from './certificate-sections/DangerDetailsSection';
import { EICSDetailsSection } from './certificate-sections/EICSDetailsSection';
import { EVCRDetailsSection } from './certificate-sections/EVCRDetailsSection';
import { MW3DetailsSection } from './certificate-sections/MW3DetailsSection';
import { SCCDetailsSection } from './certificate-sections/SCCDetailsSection';
import { VoiceAssistantToggle } from './VoiceAssistantToggle';

interface CertificateEditorProps {
  certificateType?: CertificateType;
}

export const CertificateEditor: React.FC<CertificateEditorProps> = ({ certificateType }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [certificate, setCertificate] = useState<CertificateBase | null>(null);
  const [currentSection, setCurrentSection] = useState<CertificateSection>('client_details');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, any>>({});
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');

  // Load certificate data
  useEffect(() => {
    if (id && id !== 'new') {
      loadCertificate();
    } else if (certificateType) {
      // Create new certificate with defaults
      loadNewCertificateWithDefaults();
    }
  }, [id, certificateType]);

  const loadNewCertificateWithDefaults = async () => {
    try {
      // Check if user has an active subscription BEFORE creating certificate
      // In development mode, allow certificate creation without subscription
      const isDevelopment = import.meta.env.DEV || window.location.hostname === 'localhost';
      const hasSubscription = await subscriptionService.hasActiveSubscription();

      if (!hasSubscription && !isDevelopment) {
        alert('You need an active subscription to create certificates. Please subscribe to a plan.');
        navigate('/subscription');
        return;
      }

      // Get client and installation IDs from URL params if provided
      const urlParams = new URLSearchParams(window.location.search);
      const clientId = urlParams.get('clientId');
      const installationId = urlParams.get('installationId');

      // Create certificate with pre-populated data
      const newCertificate = await certificateDataService.createCertificateWithDefaults(
        certificateType!,
        clientId || undefined,
        installationId || undefined
      );

      setCertificate(newCertificate as CertificateBase);

      // Trigger immediate save to persist the certificate
      console.log('Triggering immediate save after certificate creation');
      setTimeout(() => {
        handleSave(true, true); // Save as draft silently
      }, 100);
    } catch (error) {
      console.error('Error creating certificate with defaults:', error);
      // Fallback to basic template
      setCertificate({
        ...certificateTemplates[certificateType!],
        certificate_no: generateCertificateNumber(),
        client_name: '',
        client_address: '',
        installation_address: '',
        inspector_name: '',
        inspection_date: new Date().toISOString().split('T')[0],
      } as CertificateBase);
    } finally {
      setLoading(false);
    }
  };

  const loadCertificate = async () => {
    try {
      // Use apiClient which handles tenant isolation on the backend
      const data = await apiClient.getCertificate(id!);

      // Reconstruct certificate from database format
      const certificate: CertificateBase = {
        certificate_no: data.certificate_no,
        type: data.type,
        client_name: data.client_name,
        client_address: data.client_address,
        client_phone: data.client_phone,
        client_email: data.client_email,
        installation_address: data.installation_address,
        installation_postcode: data.installation_postcode,
        inspector_name: data.inspector_name,
        inspector_registration: data.inspector_registration,
        inspection_date: data.inspection_date,
        company_id: data.company_id,
        client_id: data.client_id,
        installation_id: data.installation_id,
        ...(data.data || {}), // Spread the JSON data if present
        ...(data.section_data || {}) // Also include section_data
      };

      setCertificate(certificate);
    } catch (error) {
      console.error('Error loading certificate:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateCertificateNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const timestamp = Date.now().toString().slice(-6); // Last 6 digits of timestamp
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${year}${month}${day}-${timestamp}-${random}`;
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

    // Auto-save as draft after 3 seconds of no changes
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    setSaveStatus('unsaved');
    const timer = setTimeout(() => {
      console.log('Auto-save triggered');
      handleSave(true, true); // Save as draft, silent save
    }, 3000);
    setAutoSaveTimer(timer);
    
    // Log when timer is set
    console.log('Auto-save timer set, will save in 3 seconds');
  };

  const handleSave = async (asDraft = true, silent = false) => {
    if (!certificate) return;

    console.log('handleSave called:', {
      asDraft,
      silent,
      id,
      certificateType: certificate.type
    });

    if (!silent) setSaving(true);
    else setSaveStatus('saving');
    try {
      // Check if this is a new certificate that requires credits
      const isNewCertificate = !id || id === 'new';
      
      // Note: Credit check already done in loadNewCertificateWithDefaults
      // Credits will be deducted on first save (draft or final)

      // Get current user from apiClient (Express backend with JWT)
      const user = await apiClient.getCurrentUser();
      if (!user) throw new Error('User not authenticated');

      // Prepare data for saving
      const { 
        certificate_no,
        type,
        client_name,
        client_address,
        client_phone,
        client_email,
        installation_address,
        installation_postcode,
        inspector_name,
        inspector_registration,
        inspection_date,
        company_id,
        client_id,
        installation_id,
        ...otherData
      } = certificate;

      // Prepare data for saving via apiClient (handles tenant isolation on backend)
      const dataToSave = {
        certificate_no,
        type,
        status: asDraft ? 'draft' : 'completed',
        client_name: client_name || '',
        client_address: client_address || '',
        client_phone: client_phone || '',
        client_email: client_email || '',
        installation_address: installation_address || '',
        installation_postcode: installation_postcode || '',
        inspector_name: inspector_name || '',
        inspector_registration: inspector_registration || '',
        inspection_date: inspection_date || new Date().toISOString().split('T')[0],
        company_id: company_id || null,
        client_id: client_id || null,
        installation_id: installation_id || null,
        data: otherData, // Store remaining data as JSON
        section_data: otherData, // Also include as section_data for backend compatibility
        modified_date: new Date().toISOString(),
        completed_date: !asDraft ? new Date().toISOString() : null
      };

      if (id && id !== 'new') {
        // Update existing certificate via apiClient
        // Backend handles user_id and tenant_id verification
        const { certificate_no: _certNo, ...updateData } = dataToSave;
        await apiClient.updateCertificate(id, updateData);
      } else {
        // Create new certificate via apiClient
        // Backend automatically sets user_id and tenant_id for data isolation
        let savedCert = null;
        let attempts = 0;
        let lastError = null;

        do {
          try {
            // Ensure required fields have values (backend validation requires non-empty)
            const clientNameForSave = dataToSave.client_name?.trim() || 'New Client';
            const addressForSave = (dataToSave.installation_address || dataToSave.client_address)?.trim() || 'Address TBC';

            savedCert = await apiClient.createCertificate({
              type: type || 'EICR',
              client_name: clientNameForSave,
              address: addressForSave,
              postcode: dataToSave.installation_postcode,
              data: {
                ...dataToSave,
                client_name: clientNameForSave,
                installation_address: addressForSave,
                certificate_no: attempts > 0 ? generateCertificateNumber() : dataToSave.certificate_no
              },
              section_data: dataToSave.data
            });
            lastError = null;
          } catch (e: any) {
            lastError = e;
            // Check for duplicate key error
            if (!e.message?.includes('duplicate') && !e.message?.includes('23505')) {
              throw e;
            }
          }
          attempts++;
        } while (lastError && attempts < 3);

        if (lastError) throw lastError;

        // Navigate to edit the newly created certificate
        if (!silent && savedCert?.id) {
          navigate(`/certificate/${savedCert.id}`, { replace: true });
        }
      }
      if (!silent) {
        alert(asDraft ? 'Draft saved successfully!' : 'Certificate saved successfully!');
      } else {
        setLastSaved(new Date());
        setSaveStatus('saved');
      }
    } catch (error) {
      console.error('Error saving certificate:', error);
      if (!silent) {
        // Extract meaningful error message
        let errorMessage = 'Error saving certificate.';
        if (error instanceof Error) {
          errorMessage = error.message;
        } else if (typeof error === 'object' && error !== null) {
          const err = error as any;
          if (err.message) {
            errorMessage = err.message;
          } else if (err.error) {
            errorMessage = err.error;
          } else if (err.details) {
            errorMessage = err.details;
          }
        }

        // Check for common error types and provide helpful messages
        if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
          errorMessage = 'Network error: Unable to reach the server. Please check your connection.';
        } else if (errorMessage.includes('401') || errorMessage.includes('Unauthorized')) {
          errorMessage = 'Session expired. Please log in again.';
        } else if (errorMessage.includes('403') || errorMessage.includes('Forbidden')) {
          errorMessage = 'Permission denied. You may not have access to save this certificate.';
        } else if (errorMessage.includes('validation') || errorMessage.includes('required')) {
          errorMessage = `Validation error: ${errorMessage}`;
        }

        alert(`Save Error: ${errorMessage}\n\nPlease try again or contact support if the issue persists.`);
      } else {
        setSaveStatus('unsaved');
      }
    } finally {
      if (!silent) setSaving(false);
    }
  };

  const handleValidate = async () => {
    if (!certificate) return;

    const result = await langflowService.validateCertificateData(
      certificate.type,
      certificate
    );

    if (!result.isValid) {
      const newErrors: Record<string, string> = {};
      result.errors.forEach(error => {
        const field = error.split(':')[0];
        newErrors[field] = error;
      });
      setErrors(newErrors);
    }

    return result;
  };

  const handleAISuggestion = async (fieldName: string) => {
    if (!certificate) return;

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
        return <ClientDetailsSectionElectraform {...commonProps} />;
      case 'installation_details':
        return <InstallationDetailsElectraform {...commonProps} />;
      case 'danger_details':
        return certificate.type === 'EDN' ?
          <DangerDetailsSection {...commonProps} certificate={certificate as EDNCertificate} /> : null;
      case 'circuit_details':
        if (certificate.type === 'EICS') {
          return <EICSDetailsSection {...commonProps} certificate={certificate as EICSCertificate} />;
        } else if (certificate.type === 'SCC') {
          return <SCCDetailsSection {...commonProps} certificate={certificate as SCCCertificate} />;
        } else if (certificate.type === 'MW3') {
          return <MW3DetailsSection {...commonProps} certificate={certificate as MW3Certificate} />;
        }
        return null;
      case 'visual_details':
        return certificate.type === 'EVCR' ?
          <EVCRDetailsSection {...commonProps} certificate={certificate as EVCRCertificate} /> : null;
      case 'supply_characteristics':
        return ['EICR', 'EIC', 'EICS', 'SCC'].includes(certificate.type) ? 
          <SupplyCharacteristicsElectraform {...commonProps} /> : null;
      case 'designer_details':
        return certificate.type === 'EIC' ? 
          <DesignerDetailsElectraform {...commonProps} /> : null;
      case 'inspection_schedule':
        return ['EICR', 'EIC'].includes(certificate.type) ? 
          <InspectionScheduleElectraform {...commonProps} /> : null;
      case 'observations':
        return certificate.type === 'EICR' ? 
          <EICRObservationsElectraform {...commonProps} certificate={certificate as EICRCertificate} /> : null;
      case 'test_results':
        return <CircuitTestResultsElectraform {...commonProps} />;
      case 'declaration':
        return <DeclarationElectraform {...commonProps} />;
      default:
        return null;
    }
  };

  const getSections = (): CertificateSection[] => {
    if (!certificate) return [];

    const baseSections: CertificateSection[] = ['client_details'];

    // Certificate-specific sections
    switch (certificate.type) {
      case 'EDN':
        baseSections.push('danger_details', 'declaration');
        break;
      case 'EVCR':
        baseSections.push('installation_details', 'visual_details', 'declaration');
        break;
      case 'MW':
        baseSections.push('installation_details', 'test_results', 'declaration');
        break;
      case 'MW3':
        baseSections.push('installation_details', 'circuit_details', 'declaration');
        break;
      case 'EICR':
        baseSections.push('installation_details', 'supply_characteristics', 'inspection_schedule', 'test_results', 'observations', 'declaration');
        break;
      case 'EIC':
        baseSections.push('installation_details', 'designer_details', 'supply_characteristics', 'inspection_schedule', 'test_results', 'declaration');
        break;
      case 'EICS':
        baseSections.push('installation_details', 'circuit_details', 'declaration');
        break;
      case 'SCC':
        baseSections.push('installation_details', 'circuit_details', 'declaration');
        break;
      default:
        baseSections.push('installation_details', 'test_results', 'declaration');
    }

    return baseSections;
  };

  if (loading) {
    return <div className="loading">Loading certificate...</div>;
  }

  if (!certificate) {
    return <div className="error">Certificate not found</div>;
  }

  const sections = getSections();
  const currentIndex = sections.indexOf(currentSection);

  return (
    <div className="certificate-editor">
      <div className="editor-header">
        <div className="header-info">
          <h1>
            {certificate.type === 'EICR' && 'Electrical Installation Condition Report'}
            {certificate.type === 'MW' && 'Minor Works Certificate'}
            {certificate.type === 'EIC' && 'Electrical Installation Certificate'}
            {certificate.type === 'EICS' && 'Electrical Installation Certificate (Short)'}
            {certificate.type === 'EDN' && 'Electrical Danger Notice'}
            {certificate.type === 'MW3' && 'Minor Works Multi-item Certificate'}
            {certificate.type === 'SCC' && 'Single Circuit Certificate'}
            {certificate.type === 'EVCR' && 'Electrical Visual Condition Report'}
          </h1>
          <p className="certificate-number">Certificate No: {certificate.certificate_no}</p>
          <p className="save-status">
            {saveStatus === 'saved' && lastSaved && `Auto-saved ${new Date(lastSaved).toLocaleTimeString()}`}
            {saveStatus === 'saving' && 'Saving...'}
            {saveStatus === 'unsaved' && 'Unsaved changes'}
          </p>
        </div>
        
        <div className="header-actions">
          <button 
            className="save-draft-btn"
            onClick={() => handleSave(true)}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button 
            className="validate-btn"
            onClick={handleValidate}
          >
            Validate
          </button>
          <button 
            className="preview-btn"
            onClick={() => {
              // Save certificate data to session storage for preview
              if (!id || id === 'new') {
                sessionStorage.setItem('certificatePreview', JSON.stringify(certificate));
              }
              navigate(`/certificate/${id || 'preview'}/preview`);
            }}
          >
            Preview & Export PDF
          </button>
          <VoiceAssistantToggle
            certificate={certificate}
            onFieldUpdate={handleFieldUpdate}
            currentSection={currentSection}
          />
        </div>
      </div>

      <div className="editor-navigation">
        {sections.map((section, index) => (
          <button
            key={section}
            className={`nav-item ${currentSection === section ? 'active' : ''} ${
              Object.keys(errors).some(key => key.startsWith(section)) ? 'has-errors' : ''
            }`}
            onClick={() => setCurrentSection(section)}
          >
            <span className="nav-number">{index + 1}</span>
            <span className="nav-label">
              {section.replace(/_/g, ' ').charAt(0).toUpperCase() + section.slice(1).replace(/_/g, ' ')}
            </span>
          </button>
        ))}
      </div>

      <div className="editor-content">
        <div className="section-container">
          {getSectionComponent()}
        </div>

        <div className="section-actions">
          <button
            className="prev-btn"
            onClick={() => setCurrentSection(sections[currentIndex - 1])}
            disabled={currentIndex === 0}
          >
            Previous
          </button>
          
          {currentIndex === sections.length - 1 ? (
            <button
              className="complete-btn"
              onClick={() => handleSave(false)}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Finalize Certificate'}
            </button>
          ) : (
            <button
              className="next-btn"
              onClick={() => setCurrentSection(sections[currentIndex + 1])}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};