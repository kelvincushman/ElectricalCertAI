import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { cssVar } from '../../styles/theme';

interface ClientDetailsSectionElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const ClientDetailsSectionElectraform: React.FC<ClientDetailsSectionElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
  aiSuggestions,
  onRequestAISuggestion,
}) => {
  const inputStyle = {
    width: '100%',
    padding: '8px',
    border: `1px solid ${cssVar.border}`,
    borderRadius: '4px',
    fontSize: '14px',
    color: '#000',
    backgroundColor: '#fff',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold' as const,
    color: cssVar.textSecondary,
  };

  const sectionBoxStyle = {
    backgroundColor: 'white',
    padding: '20px',
    marginBottom: '20px',
    border: '1px solid #ddd',
  };

  return (
    <div style={{ padding: '20px', backgroundColor: cssVar.bgSecondary }}>
      {/* Main Header */}
      <div style={{ backgroundColor: cssVar.sectionHeaderBg, color: cssVar.sectionHeaderText, padding: '10px', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>DETAILS OF THE CLIENT / PERSON ORDERING THE REPORT</h3>
      </div>

      {/* Client Information Section */}
      <div style={sectionBoxStyle}>
        <h4 style={{ margin: '0 0 15px 0', color: cssVar.textPrimary, borderBottom: '2px solid #10b981', paddingBottom: '8px' }}>
          Client Information
        </h4>

        {/* Client Name with Add New button */}
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>
            Client Name: <span style={{ color: 'red' }}>*</span>
          </label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              style={{ ...inputStyle, flex: 1 }}
              value={certificate.client_name || ''}
              onChange={(e) => onFieldUpdate({ client_name: e.target.value })}
              placeholder="Enter client name"
            />
            <button
              style={{
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>+</span> Add New client
            </button>
          </div>
          {errors.client_name && (
            <span style={{ color: cssVar.error, fontSize: '12px' }}>{errors.client_name}</span>
          )}
        </div>

        {/* Address */}
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Address:</label>
          <input
            type="text"
            style={inputStyle}
            value={certificate.client_address || ''}
            onChange={(e) => onFieldUpdate({ client_address: e.target.value })}
            placeholder="Enter address"
          />
        </div>

        {/* Town and County */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={labelStyle}>Town:</label>
            <input
              type="text"
              style={inputStyle}
              value={certificate.client_town || ''}
              onChange={(e) => onFieldUpdate({ client_town: e.target.value })}
              placeholder="Enter town"
            />
          </div>
          <div>
            <label style={labelStyle}>County:</label>
            <input
              type="text"
              style={inputStyle}
              value={certificate.client_county || ''}
              onChange={(e) => onFieldUpdate({ client_county: e.target.value })}
              placeholder="Enter county"
            />
          </div>
        </div>

        {/* Postcode, Telephone, Mobile, Email */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '15px' }}>
          <div>
            <label style={labelStyle}>Postcode:</label>
            <input
              type="text"
              style={inputStyle}
              value={certificate.client_postcode || ''}
              onChange={(e) => onFieldUpdate({ client_postcode: e.target.value })}
              placeholder="Postcode"
            />
          </div>
          <div>
            <label style={labelStyle}>Telephone:</label>
            <input
              type="tel"
              style={inputStyle}
              value={certificate.client_phone || ''}
              onChange={(e) => onFieldUpdate({ client_phone: e.target.value })}
              placeholder="Telephone"
            />
          </div>
          <div>
            <label style={labelStyle}>Mobile:</label>
            <input
              type="tel"
              style={inputStyle}
              value={certificate.client_mobile || ''}
              onChange={(e) => onFieldUpdate({ client_mobile: e.target.value })}
              placeholder="Mobile"
            />
          </div>
          <div>
            <label style={labelStyle}>Email:</label>
            <input
              type="email"
              style={inputStyle}
              value={certificate.client_email || ''}
              onChange={(e) => onFieldUpdate({ client_email: e.target.value })}
              placeholder="Email"
            />
            {errors.client_email && (
              <span style={{ color: cssVar.error, fontSize: '12px' }}>{errors.client_email}</span>
            )}
          </div>
        </div>
      </div>

      {/* Reasons for Report Section */}
      <div style={{ backgroundColor: cssVar.sectionHeaderBg, color: cssVar.sectionHeaderText, padding: '10px', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>REASONS FOR PRODUCING THIS REPORT</h3>
      </div>

      <div style={sectionBoxStyle}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <label style={labelStyle}>Reasons for Producing this Report:</label>
            <textarea
              style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
              value={(certificate as any).reasons_for_report || ''}
              onChange={(e) => onFieldUpdate({ reasons_for_report: e.target.value })}
              placeholder="Enter reasons for producing this report"
            />
          </div>
          <div>
            <label style={labelStyle}>Date Inspection Carried Out:</label>
            <input
              type="date"
              style={inputStyle}
              value={(certificate as any).inspection_date || ''}
              onChange={(e) => onFieldUpdate({ inspection_date: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Installation Details Section */}
      <div style={{ backgroundColor: cssVar.sectionHeaderBg, color: cssVar.sectionHeaderText, padding: '10px', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>DETAILS OF THE INSTALLATION WHICH IS THE SUBJECT OF THIS REPORT</h3>
      </div>

      <div style={sectionBoxStyle}>
        <h4 style={{ margin: '0 0 15px 0', color: cssVar.textPrimary, borderBottom: '2px solid #10b981', paddingBottom: '8px' }}>
          Installation Information
        </h4>

        {/* Occupier Name with Add New button */}
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Occupier Name:</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              style={{ ...inputStyle, flex: 1 }}
              value={(certificate as any).occupier_name || ''}
              onChange={(e) => onFieldUpdate({ occupier_name: e.target.value })}
              placeholder="Enter occupier name"
            />
            <button
              style={{
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>+</span> Add New installation
            </button>
          </div>
        </div>

        {/* Address Selection */}
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Address:</label>
          <select
            style={inputStyle}
            value=""
            onChange={(e) => {
              if (e.target.value) {
                onFieldUpdate({ installation_address: e.target.value });
              }
            }}
          >
            <option value="">Select address or enter manually below</option>
          </select>
        </div>

        {/* Manual Address Entry */}
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            style={inputStyle}
            value={certificate.installation_address || ''}
            onChange={(e) => onFieldUpdate({ installation_address: e.target.value })}
            placeholder="Or enter address manually"
          />
        </div>

        {/* Town and County */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={labelStyle}>Town:</label>
            <input
              type="text"
              style={inputStyle}
              value={(certificate as any).installation_town || ''}
              onChange={(e) => onFieldUpdate({ installation_town: e.target.value })}
              placeholder="Enter town"
            />
          </div>
          <div>
            <label style={labelStyle}>County:</label>
            <input
              type="text"
              style={inputStyle}
              value={(certificate as any).installation_county || ''}
              onChange={(e) => onFieldUpdate({ installation_county: e.target.value })}
              placeholder="Enter county"
            />
          </div>
        </div>

        {/* Postcode, Telephone, Previous Certificate */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={labelStyle}>Postcode:</label>
            <input
              type="text"
              style={inputStyle}
              value={(certificate as any).installation_postcode || ''}
              onChange={(e) => onFieldUpdate({ installation_postcode: e.target.value })}
              placeholder="Postcode"
            />
          </div>
          <div>
            <label style={labelStyle}>Telephone:</label>
            <input
              type="tel"
              style={inputStyle}
              value={(certificate as any).installation_phone || ''}
              onChange={(e) => onFieldUpdate({ installation_phone: e.target.value })}
              placeholder="Telephone"
            />
          </div>
          <div>
            <label style={labelStyle}>Previous Report/Certificate No:</label>
            <input
              type="text"
              style={inputStyle}
              value={(certificate as any).previous_certificate_no || ''}
              onChange={(e) => onFieldUpdate({ previous_certificate_no: e.target.value })}
              placeholder="Certificate number"
            />
          </div>
        </div>
      </div>

      {/* Installation Assessment Section */}
      <div style={sectionBoxStyle}>
        <h4 style={{ margin: '0 0 15px 0', color: cssVar.textPrimary, borderBottom: '2px solid #10b981', paddingBottom: '8px' }}>
          Installation Assessment
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Left Column */}
          <div>
            {/* Evidence of additions/alterations */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Evidence of Additions/Alterations:</label>
              <div style={{ display: 'flex', gap: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="evidence_of_alterations"
                    value="yes"
                    checked={(certificate as any).evidence_of_alterations === 'yes'}
                    onChange={(e) => onFieldUpdate({ evidence_of_alterations: e.target.value })}
                    style={{ marginRight: '5px' }}
                  />
                  Yes
                </label>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="evidence_of_alterations"
                    value="no"
                    checked={(certificate as any).evidence_of_alterations === 'no'}
                    onChange={(e) => onFieldUpdate({ evidence_of_alterations: e.target.value })}
                    style={{ marginRight: '5px' }}
                  />
                  No
                </label>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="evidence_of_alterations"
                    value="not_apparent"
                    checked={(certificate as any).evidence_of_alterations === 'not_apparent'}
                    onChange={(e) => onFieldUpdate({ evidence_of_alterations: e.target.value })}
                    style={{ marginRight: '5px' }}
                  />
                  Not apparent
                </label>
              </div>
            </div>

            {/* If yes, estimated age */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>If Yes, Estimated Age:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="number"
                  style={{ ...inputStyle, width: '100px' }}
                  value={(certificate as any).alterations_age || ''}
                  onChange={(e) => onFieldUpdate({ alterations_age: e.target.value })}
                  disabled={(certificate as any).evidence_of_alterations !== 'yes'}
                />
                <span>Years</span>
              </div>
            </div>

            {/* Estimated age of installation */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Estimated Age of the Installation:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="number"
                  style={{ ...inputStyle, width: '100px' }}
                  value={(certificate as any).installation_age || ''}
                  onChange={(e) => onFieldUpdate({ installation_age: e.target.value })}
                />
                <span>Years</span>
              </div>
            </div>

            {/* Date of previous inspection with Unknown checkbox */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Date of Previous Inspection:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={(certificate as any).previous_inspection_unknown || false}
                    onChange={(e) => onFieldUpdate({ previous_inspection_unknown: e.target.checked })}
                    style={{ marginRight: '5px' }}
                  />
                  Unknown
                </label>
              </div>
              <input
                type="date"
                style={inputStyle}
                value={(certificate as any).previous_inspection_date || ''}
                onChange={(e) => onFieldUpdate({ previous_inspection_date: e.target.value })}
                disabled={(certificate as any).previous_inspection_unknown}
              />
            </div>
          </div>

          {/* Right Column */}
          <div>
            {/* Description of premises */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Description of Premises:</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={(certificate as any).premises_residential || false}
                    onChange={(e) => onFieldUpdate({ premises_residential: e.target.checked })}
                    style={{ marginRight: '5px' }}
                  />
                  Residential
                </label>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={(certificate as any).premises_commercial || false}
                    onChange={(e) => onFieldUpdate({ premises_commercial: e.target.checked })}
                    style={{ marginRight: '5px' }}
                  />
                  Commercial
                </label>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={(certificate as any).premises_industrial || false}
                    onChange={(e) => onFieldUpdate({ premises_industrial: e.target.checked })}
                    style={{ marginRight: '5px' }}
                  />
                  Industrial
                </label>
              </div>
              <div style={{ marginTop: '10px' }}>
                <label style={{ ...labelStyle, fontWeight: 'normal' }}>Other:</label>
                <input
                  type="text"
                  style={inputStyle}
                  value={(certificate as any).premises_other || ''}
                  onChange={(e) => onFieldUpdate({ premises_other: e.target.value })}
                  placeholder="Specify other premises type"
                />
              </div>
            </div>

            {/* Installation records available */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Installation Records Available:</label>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="records_available"
                    value="yes"
                    checked={(certificate as any).records_available === 'yes'}
                    onChange={(e) => onFieldUpdate({ records_available: e.target.value })}
                    style={{ marginRight: '5px' }}
                  />
                  Yes
                </label>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="records_available"
                    value="no"
                    checked={(certificate as any).records_available === 'no'}
                    onChange={(e) => onFieldUpdate({ records_available: e.target.value })}
                    style={{ marginRight: '5px' }}
                  />
                  No
                </label>
                <span style={{ color: '#6b7280', fontSize: '12px' }}>(Regulation 621.1)</span>
              </div>
            </div>

            {/* Records held by */}
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Records Held By:</label>
              <input
                type="text"
                style={inputStyle}
                value={(certificate as any).records_held_by || ''}
                onChange={(e) => onFieldUpdate({ records_held_by: e.target.value })}
                placeholder="Name of record holder"
                disabled={(certificate as any).records_available !== 'yes'}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
