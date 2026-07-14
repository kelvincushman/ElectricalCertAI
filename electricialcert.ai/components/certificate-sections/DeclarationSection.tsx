import React, { useEffect, useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { certificateDataService } from '../../services/certificateDataService';
import { DigitalSignature } from '../DigitalSignature';

interface DeclarationSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const DeclarationSection: React.FC<DeclarationSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [engineerLoaded, setEngineerLoaded] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);

  useEffect(() => {
    loadDefaultEngineer();
  }, []);

  const loadDefaultEngineer = async () => {
    if (!engineerLoaded && (!certificate.inspector_name || !certificate.inspector_registration)) {
      const engineer = await certificateDataService.getDefaultEngineer();
      if (engineer) {
        onFieldUpdate({
          inspector_name: certificate.inspector_name || engineer.name,
          inspector_registration: certificate.inspector_registration || engineer.registration_number,
        });
      }
      setEngineerLoaded(true);
    }
  };

  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  return (
    <div className="section-form">
      <h2>Declaration & Signatures</h2>
      
      <div className="declaration-text">
        <h3>Declaration</h3>
        <p>
          I/We certify that the said installation has been designed, constructed, inspected and tested in 
          accordance with BS 7671:2018+A2:2022 (IET Wiring Regulations) and that the said work, 
          to the best of my/our knowledge and belief, at the time of my/our inspection, complied with 
          BS 7671 except as detailed in this Certificate.
        </p>
      </div>

      <div className="form-group">
        <label>Additional Notes</label>
        <textarea
          className="form-input"
          value={certificate.notes || ''}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Any additional notes or comments..."
          rows={4}
        />
      </div>

      <h3>Inspector Details</h3>
      
      <div className="form-row">
        <div className="form-group">
          <label>
            Inspector Name <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors.inspector_name ? 'error' : ''}`}
            value={certificate.inspector_name || ''}
            onChange={(e) => handleChange('inspector_name', e.target.value)}
            placeholder="Full name"
            // Auto-populated from default engineer
          />
          {errors.inspector_name && (
            <span className="form-error">{errors.inspector_name}</span>
          )}
        </div>

        <div className="form-group">
          <label>Registration Number</label>
          <input
            type="text"
            className="form-input"
            value={certificate.inspector_registration || ''}
            onChange={(e) => handleChange('inspector_registration', e.target.value)}
            placeholder="NICEIC/NAPIT/etc number"
          />
        </div>
      </div>

      <div className="form-group">
        <label>
          Inspection Date <span className="required">*</span>
        </label>
        <input
          type="date"
          className={`form-input ${errors.inspection_date ? 'error' : ''}`}
          value={certificate.inspection_date || ''}
          onChange={(e) => handleChange('inspection_date', e.target.value)}
          // Current date is set by default
        />
        {errors.inspection_date && (
          <span className="form-error">{errors.inspection_date}</span>
        )}
      </div>

      <div className="signature-section">
        <h3>Electronic Signature</h3>
        <div className="signature-pad">
          <p>Electronic signature will be applied when certificate is completed</p>
          {certificate.inspector_signature ? (
            <div className="signature-preview">
              <img src={certificate.inspector_signature} alt="Inspector signature" />
              <button
                type="button"
                className="change-signature-btn"
                onClick={() => setShowSignatureModal(true)}
              >
                Change Signature
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="capture-signature-btn"
              onClick={() => setShowSignatureModal(true)}
            >
              Capture Signature
            </button>
          )}
        </div>
      </div>

      <div className="completion-checklist">
        <h3>Before Completing</h3>
        <ul>
          <li>✓ All required fields have been completed</li>
          <li>✓ All test results have been recorded</li>
          <li>✓ All observations have been documented</li>
          <li>✓ Client has been informed of any defects</li>
          <li>✓ Recommended next inspection date has been set</li>
        </ul>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="save-draft-btn"
          onClick={() => {
            onFieldUpdate({ status: 'draft' });
          }}
        >
          Save as Draft
        </button>
        
        <button
          type="button"
          className="complete-btn"
          onClick={() => {
            onFieldUpdate({ status: 'completed' });
          }}
        >
          Complete Certificate
        </button>
      </div>

      <div className="form-info">
        <p>
          <strong>Important:</strong> Once completed, the certificate will be locked and cannot be edited. 
          Ensure all information is correct before completing.
        </p>
      </div>

      {showSignatureModal && (
        <DigitalSignature
          signatory={certificate.inspector_name || 'Inspector'}
          initialSignature={certificate.inspector_signature}
          onSave={(signatureData) => {
            handleChange('inspector_signature', signatureData);
            setShowSignatureModal(false);
          }}
          onCancel={() => setShowSignatureModal(false)}
        />
      )}
    </div>
  );
};