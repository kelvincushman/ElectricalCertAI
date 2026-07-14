import React, { useState, useEffect } from 'react';
import { CertificateBase } from '../../types/certificates';
import { certificateDataService, InstallationData } from '../../services/certificateDataService';

interface InstallationDetailsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const InstallationDetailsSection: React.FC<InstallationDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
  aiSuggestions,
  onRequestAISuggestion,
}) => {
  const [installations, setInstallations] = useState<InstallationData[]>([]);
  const [showInstallationSelect, setShowInstallationSelect] = useState(false);
  const [selectedInstallationId, setSelectedInstallationId] = useState<string>('');
  const [useClientAddress, setUseClientAddress] = useState(false);
  const [engineerLoaded, setEngineerLoaded] = useState(false);

  useEffect(() => {
    loadInstallations();
    loadDefaultEngineer();
  }, []);

  const loadInstallations = async () => {
    const installationList = await certificateDataService.getInstallations();
    setInstallations(installationList);
  };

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

  const handleChange = (field: string, value: string) => {
    onFieldUpdate({ [field]: value });
  };

  const handleInstallationSelect = async (installationId: string) => {
    if (!installationId) return;
    
    const installation = await certificateDataService.getInstallation(installationId);
    if (installation) {
      const updates = certificateDataService.populateCertificateFromInstallation({}, installation);
      onFieldUpdate(updates);
      setSelectedInstallationId(installationId);
      setShowInstallationSelect(false);
    }
  };

  const handleUseClientAddress = () => {
    if (certificate.client_address) {
      onFieldUpdate({
        installation_address: certificate.client_address,
      });
      setUseClientAddress(true);
    }
  };

  return (
    <div className="section-form">
      <h2>Installation Details</h2>
      
      {/* Installation Selection */}
      <div className="form-group">
        <label>Select Existing Installation</label>
        <div className="installation-selector">
          {!showInstallationSelect ? (
            <div className="selection-buttons">
              <button
                type="button"
                className="select-installation-btn"
                onClick={() => setShowInstallationSelect(true)}
              >
                Select from existing installations
              </button>
              {certificate.client_address && (
                <button
                  type="button"
                  className="use-client-address-btn"
                  onClick={handleUseClientAddress}
                >
                  Use client address
                </button>
              )}
            </div>
          ) : (
            <div className="installation-select-wrapper">
              <select
                className="form-input"
                value={selectedInstallationId}
                onChange={(e) => handleInstallationSelect(e.target.value)}
              >
                <option value="">-- Select an installation --</option>
                {installations.map(installation => (
                  <option key={installation.id} value={installation.id}>
                    {installation.address} {installation.occupier && `(${installation.occupier})`}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowInstallationSelect(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
        <div className="form-hint">
          Select an existing installation, use the client address, or enter manually below
        </div>
      </div>

      <div className="divider">
        <span>or enter manually</span>
      </div>
      
      <div className="form-group">
        <label>
          Installation Address <span className="required">*</span>
        </label>
        <div style={{ position: 'relative' }}>
          <textarea
            className={`form-input ${errors.installation_address ? 'error' : ''}`}
            value={certificate.installation_address || ''}
            onChange={(e) => handleChange('installation_address', e.target.value)}
            placeholder="Enter the address of the installation"
            rows={3}
          />
          <button
            className="ai-suggestion-trigger"
            onClick={() => onRequestAISuggestion('installation_address')}
            type="button"
          >
            AI
          </button>
        </div>
        {errors.installation_address && (
          <span className="form-error">{errors.installation_address}</span>
        )}
        <div className="form-hint">
          If different from client address, enter the full address where the electrical work was carried out.
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Postcode</label>
          <input
            type="text"
            className={`form-input ${errors.installation_postcode ? 'error' : ''}`}
            value={certificate.installation_postcode || ''}
            onChange={(e) => handleChange('installation_postcode', e.target.value)}
            placeholder="SW1A 1AA"
          />
          {errors.installation_postcode && (
            <span className="form-error">{errors.installation_postcode}</span>
          )}
        </div>

        <div className="form-group">
          <label>Occupier</label>
          <input
            type="text"
            className="form-input"
            value={certificate.occupier || ''}
            onChange={(e) => handleChange('occupier', e.target.value)}
            placeholder="Name of occupier if different from client"
          />
        </div>
      </div>

      <div className="form-group">
        <label>
          Installation Description <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.installation_description ? 'error' : ''}`}
          value={certificate.installation_description || ''}
          onChange={(e) => handleChange('installation_description', e.target.value)}
          placeholder="Describe the installation (e.g., Domestic dwelling, 3 bedroom house, Commercial office, etc.)"
          rows={4}
        />
        {errors.installation_description && (
          <span className="form-error">{errors.installation_description}</span>
        )}
      </div>

      <h3>Inspector Details</h3>
      <p className="section-note">
        Automatically populated from your default engineer settings
      </p>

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
            placeholder="Your full name"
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
            placeholder="Your registration/scheme number"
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
        />
        {errors.inspection_date && (
          <span className="form-error">{errors.inspection_date}</span>
        )}
      </div>

      {certificate.type === 'EICR' && (
        <div className="form-group">
          <label>
            Purpose of Report <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.purpose_of_report ? 'error' : ''}`}
            value={(certificate as any).purpose_of_report || ''}
            onChange={(e) => handleChange('purpose_of_report', e.target.value)}
          >
            <option value="">Select purpose...</option>
            <option value="Landlord">Landlord Safety Check</option>
            <option value="Change of Occupancy">Change of Occupancy</option>
            <option value="Insurance">Insurance Purposes</option>
            <option value="Other">Other</option>
          </select>
          {errors.purpose_of_report && (
            <span className="form-error">{errors.purpose_of_report}</span>
          )}
        </div>
      )}

      {certificate.type === 'MW' && (
        <>
          <div className="form-group">
            <label>
              Description of Work <span className="required">*</span>
            </label>
            <textarea
              className={`form-input ${errors.work_description ? 'error' : ''}`}
              value={(certificate as any).work_description || ''}
              onChange={(e) => handleChange('work_description', e.target.value)}
              placeholder="Describe the minor works carried out"
              rows={3}
            />
            {errors.work_description && (
              <span className="form-error">{errors.work_description}</span>
            )}
          </div>

          <div className="form-group">
            <label>
              Location of Work <span className="required">*</span>
            </label>
            <input
              type="text"
              className={`form-input ${errors.work_location ? 'error' : ''}`}
              value={(certificate as any).work_location || ''}
              onChange={(e) => handleChange('work_location', e.target.value)}
              placeholder="e.g., Kitchen, First floor bedroom, etc."
            />
            {errors.work_location && (
              <span className="form-error">{errors.work_location}</span>
            )}
          </div>
        </>
      )}

      {certificate.type === 'EIC' && (
        <div className="form-group">
          <label>Type of Installation</label>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={(certificate as any).new_installation || false}
                onChange={(e) => handleChange('new_installation', e.target.checked)}
              />
              <span>New Installation</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={(certificate as any).alteration_addition || false}
                onChange={(e) => handleChange('alteration_addition', e.target.checked)}
              />
              <span>Alteration/Addition to existing installation</span>
            </label>
          </div>
        </div>
      )}

      <style>{`
        .installation-selector {
          margin-bottom: 16px;
        }

        .selection-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .select-installation-btn,
        .use-client-address-btn {
          background: #007AFF;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.2s;
        }

        .select-installation-btn:hover,
        .use-client-address-btn:hover {
          background: #0051D5;
        }

        .use-client-address-btn {
          background: #34C759;
        }

        .use-client-address-btn:hover {
          background: #248A3D;
        }

        .installation-select-wrapper {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .installation-select-wrapper select {
          flex: 1;
        }

        .cancel-btn {
          background: #F5F5F7;
          color: #1d1d1f;
          border: 1px solid #d1d1d6;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
        }

        .cancel-btn:hover {
          background: #E8E8ED;
        }

        .divider {
          text-align: center;
          margin: 24px 0;
          position: relative;
        }

        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #d1d1d6;
        }

        .divider span {
          background: white;
          padding: 0 16px;
          position: relative;
          color: #1a1a1a;
          font-size: 14px;
        }

        .section-note {
          color: #1a1a1a;
          font-size: 14px;
          margin: -8px 0 16px 0;
        }

        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .checkbox-label input[type="checkbox"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }

        .checkbox-label span {
          font-size: 16px;
        }
      `}</style>
    </div>
  );
};