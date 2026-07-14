import React, { useState, useEffect } from 'react';
import { CertificateBase } from '../../types/certificates';
import { certificateDataService, ClientData } from '../../services/certificateDataService';

interface ClientDetailsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const ClientDetailsSection: React.FC<ClientDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
  aiSuggestions,
  onRequestAISuggestion,
}) => {
  const [clients, setClients] = useState<ClientData[]>([]);
  const [showClientSelect, setShowClientSelect] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [companyLoaded, setCompanyLoaded] = useState(false);

  useEffect(() => {
    loadClients();
    loadDefaultCompany();
  }, []);

  const loadClients = async () => {
    const clientList = await certificateDataService.getClients();
    setClients(clientList);
  };

  const loadDefaultCompany = async () => {
    if (!companyLoaded && (!certificate.company_name || !certificate.company_address)) {
      const company = await certificateDataService.getDefaultCompany();
      if (company) {
        onFieldUpdate({
          company_name: certificate.company_name || company.company_name,
          company_address: certificate.company_address || company.address,
          company_phone: certificate.company_phone || company.phone,
          company_email: certificate.company_email || company.email,
        });
      }
      setCompanyLoaded(true);
    }
  };

  const handleChange = (field: string, value: string) => {
    onFieldUpdate({ [field]: value });
  };

  const applySuggestion = (field: string, value: string) => {
    onFieldUpdate({ [field]: value });
  };

  const handleClientSelect = async (clientId: string) => {
    if (!clientId) return;
    
    const client = await certificateDataService.getClient(clientId);
    if (client) {
      const updates = certificateDataService.populateCertificateFromClient({}, client);
      onFieldUpdate(updates);
      setSelectedClientId(clientId);
      setShowClientSelect(false);
    }
  };

  return (
    <div className="section-form">
      <h2>Client Details</h2>
      
      {/* Client Selection */}
      <div className="form-group">
        <label>Select Existing Client</label>
        <div className="client-selector">
          {!showClientSelect ? (
            <button
              type="button"
              className="select-client-btn"
              onClick={() => setShowClientSelect(true)}
            >
              Select from existing clients
            </button>
          ) : (
            <div className="client-select-wrapper">
              <select
                className="form-input"
                value={selectedClientId}
                onChange={(e) => handleClientSelect(e.target.value)}
              >
                <option value="">-- Select a client --</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.client_name} - {client.address}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowClientSelect(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
        <div className="form-hint">
          Select an existing client to auto-fill their details, or enter manually below
        </div>
      </div>

      <div className="divider">
        <span>or enter manually</span>
      </div>
      
      <div className="form-group">
        <label>
          Client Name <span className="required">*</span>
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className={`form-input ${errors.client_name ? 'error' : ''}`}
            value={certificate.client_name || ''}
            onChange={(e) => handleChange('client_name', e.target.value)}
            placeholder="Enter client's full name"
          />
          <button
            className="ai-suggestion-trigger"
            onClick={() => onRequestAISuggestion('client_name')}
            type="button"
          >
            AI
          </button>
        </div>
        {errors.client_name && (
          <span className="form-error">{errors.client_name}</span>
        )}
        {aiSuggestions.client_name && (
          <div className="ai-suggestions">
            <h4>AI Suggestions:</h4>
            {aiSuggestions.client_name.map((suggestion: string, index: number) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => applySuggestion('client_name', suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-group">
        <label>
          Client Address <span className="required">*</span>
        </label>
        <div style={{ position: 'relative' }}>
          <textarea
            className={`form-input ${errors.client_address ? 'error' : ''}`}
            value={certificate.client_address || ''}
            onChange={(e) => handleChange('client_address', e.target.value)}
            placeholder="Enter client's full address"
            rows={3}
          />
          <button
            className="ai-suggestion-trigger"
            onClick={() => onRequestAISuggestion('client_address')}
            type="button"
          >
            AI
          </button>
        </div>
        {errors.client_address && (
          <span className="form-error">{errors.client_address}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Client Phone</label>
          <input
            type="tel"
            className={`form-input ${errors.client_phone ? 'error' : ''}`}
            value={certificate.client_phone || ''}
            onChange={(e) => handleChange('client_phone', e.target.value)}
            placeholder="+44 7700 900000"
          />
          {errors.client_phone && (
            <span className="form-error">{errors.client_phone}</span>
          )}
        </div>

        <div className="form-group">
          <label>Client Email</label>
          <input
            type="email"
            className={`form-input ${errors.client_email ? 'error' : ''}`}
            value={certificate.client_email || ''}
            onChange={(e) => handleChange('client_email', e.target.value)}
            placeholder="client@example.com"
          />
          {errors.client_email && (
            <span className="form-error">{errors.client_email}</span>
          )}
        </div>
      </div>

      <h3>Company Details</h3>
      <p className="section-note">
        Automatically populated from your default company settings
      </p>

      <div className="form-group">
        <label>Company Name</label>
        <input
          type="text"
          className="form-input"
          value={certificate.company_name || ''}
          onChange={(e) => handleChange('company_name', e.target.value)}
          placeholder="Your company name"
        />
      </div>

      <div className="form-group">
        <label>Company Address</label>
        <textarea
          className="form-input"
          value={certificate.company_address || ''}
          onChange={(e) => handleChange('company_address', e.target.value)}
          placeholder="Your company address"
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Company Phone</label>
          <input
            type="tel"
            className="form-input"
            value={certificate.company_phone || ''}
            onChange={(e) => handleChange('company_phone', e.target.value)}
            placeholder="Company phone"
          />
        </div>

        <div className="form-group">
          <label>Company Email</label>
          <input
            type="email"
            className="form-input"
            value={certificate.company_email || ''}
            onChange={(e) => handleChange('company_email', e.target.value)}
            placeholder="Company email"
          />
        </div>
      </div>

      <div className="form-info">
        <p>
          <strong>Tip:</strong> You can use voice commands like "Client name is John Smith" or 
          "Client phone is 07700 900123" to fill these fields quickly.
        </p>
      </div>

      <style>{`
        .client-selector {
          margin-bottom: 16px;
        }

        .select-client-btn {
          background: #007AFF;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.2s;
        }

        .select-client-btn:hover {
          background: #0051D5;
        }

        .client-select-wrapper {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .client-select-wrapper select {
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
      `}</style>
    </div>
  );
};