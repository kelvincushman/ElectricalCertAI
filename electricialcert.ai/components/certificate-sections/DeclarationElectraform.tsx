import React, { useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';
import { DigitalSignature } from '../DigitalSignature';

interface DeclarationElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const DeclarationElectraform: React.FC<DeclarationElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [showInspectorSignature, setShowInspectorSignature] = useState(false);
  const [showAuthoriserSignature, setShowAuthoriserSignature] = useState(false);

  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const handleCheckboxChange = (field: string, checked: boolean) => {
    onFieldUpdate({ [field]: checked });
  };

  const handleInspectorSignatureSave = (signatureData: string) => {
    onFieldUpdate({ signature: signatureData });
    setShowInspectorSignature(false);
  };

  const handleAuthoriserSignatureSave = (signatureData: string) => {
    onFieldUpdate({ authoriser_signature: signatureData });
    setShowAuthoriserSignature(false);
  };

  return (
    <div style={formStyles.container}>
      {/* Main Header */}
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>SUMMARY OF INSPECTION & DECLARATION</h3>
      </div>

      {/* Summary of Inspection Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Summary of the Condition of the Installation</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Overall Assessment (select one): <span style={formStyles.required}>*</span>
          </label>
          <div style={{ ...formStyles.checkboxGroup, marginTop: '10px' }}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="overall_assessment"
                value="satisfactory"
                checked={certificate.overall_assessment === 'satisfactory'}
                onChange={(e) => handleChange('overall_assessment', e.target.value)}
                style={{ ...formStyles.checkboxInput, width: '18px', height: '18px' }}
              />
              <span style={{ fontSize: '16px' }}>Satisfactory</span>
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="overall_assessment"
                value="unsatisfactory"
                checked={certificate.overall_assessment === 'unsatisfactory'}
                onChange={(e) => handleChange('overall_assessment', e.target.value)}
                style={{ ...formStyles.checkboxInput, width: '18px', height: '18px' }}
              />
              <span style={{ fontSize: '16px' }}>Unsatisfactory</span>
            </label>
          </div>
          {errors.overall_assessment && <span style={formStyles.errorMessage}>{errors.overall_assessment}</span>}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Next Inspection Date:</label>
          <input
            type="date"
            value={certificate.next_inspection_date || ''}
            onChange={(e) => handleChange('next_inspection_date', e.target.value)}
            style={{ ...formStyles.input, width: '200px' }}
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Summary Comments:</label>
          <textarea
            value={certificate.summary_comments || ''}
            onChange={(e) => handleChange('summary_comments', e.target.value)}
            style={{ ...formStyles.textarea, minHeight: '100px' }}
            placeholder="Enter any summary comments or general observations about the installation..."
          />
        </div>
      </div>

      {/* Inspector Details Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Inspector Details</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Inspector Name: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.inspector_name || ''}
              onChange={(e) => handleChange('inspector_name', e.target.value)}
              style={formStyles.input}
              placeholder="Enter inspector's full name"
            />
            {errors.inspector_name && <span style={formStyles.errorMessage}>{errors.inspector_name}</span>}
          </div>

          <div>
            <label style={formStyles.label}>Registration Number:</label>
            <input
              type="text"
              value={certificate.inspector_registration || ''}
              onChange={(e) => handleChange('inspector_registration', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., NICEIC 123456"
            />
          </div>
        </div>

        <div style={{ ...formStyles.gridTwo, marginTop: '15px' }}>
          <div>
            <label style={formStyles.label}>Position/Title:</label>
            <input
              type="text"
              value={certificate.inspector_position || ''}
              onChange={(e) => handleChange('inspector_position', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., Qualified Supervisor"
            />
          </div>

          <div>
            <label style={formStyles.label}>Company:</label>
            <input
              type="text"
              value={certificate.inspector_company || ''}
              onChange={(e) => handleChange('inspector_company', e.target.value)}
              style={formStyles.input}
              placeholder="Company name"
            />
          </div>
        </div>
      </div>

      {/* Declaration Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Declaration</h4>

        <div style={{
          backgroundColor: '#e7f3ff',
          padding: '15px',
          borderRadius: '6px',
          marginBottom: '20px',
          border: '1px solid #b3d7ff'
        }}>
          <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.6', color: '#1a1a1a' }}>
            I/We CERTIFY that the said installation has been inspected and tested by me/us in accordance with
            BS 7671 - Requirements for Electrical Installations and that the work for which I/we have been
            responsible complies with the requirements of the said British Standard except for the departures,
            if any, detailed as follows:
          </p>

          <textarea
            value={certificate.departures || ''}
            onChange={(e) => handleChange('departures', e.target.value)}
            style={{ ...formStyles.textarea, minHeight: '60px', marginTop: '10px' }}
            placeholder="List any departures from BS 7671 (if none, enter 'None')"
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={{ ...formStyles.checkboxLabel, alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              checked={certificate.declaration_agreed || false}
              onChange={(e) => handleCheckboxChange('declaration_agreed', e.target.checked)}
              style={{ ...formStyles.checkboxInput, marginTop: '3px', width: '18px', height: '18px' }}
            />
            <span style={{ fontSize: '14px', lineHeight: '1.5', color: '#1a1a1a' }}>
              I confirm that I have inspected and tested this electrical installation in accordance with
              BS 7671 and to the best of my knowledge and belief, at the time of my inspection and testing,
              the installation complied with BS 7671 except as detailed above.
            </span>
          </label>
          {errors.declaration_agreed && <span style={{ ...formStyles.errorMessage, marginLeft: '28px' }}>{errors.declaration_agreed}</span>}
        </div>
      </div>

      {/* Signature Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Signature</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Signature: <span style={formStyles.required}>*</span>
            </label>
            <div
              onClick={() => setShowInspectorSignature(true)}
              style={{
                width: '100%',
                height: '100px',
                border: `2px dashed ${certificate.signature ? cssVar.accent : cssVar.border}`,
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: certificate.signature ? '#fff' : '#f9fafb',
                cursor: 'pointer',
                overflow: 'hidden'
              }}
            >
              {certificate.signature ? (
                <img
                  src={certificate.signature}
                  alt="Inspector signature"
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
              ) : (
                <span style={{ color: '#6b7280', fontSize: '14px' }}>Click to sign</span>
              )}
            </div>
            {errors.signature && <span style={formStyles.errorMessage}>{errors.signature}</span>}
          </div>

          <div>
            <label style={formStyles.label}>
              Date: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="date"
              value={certificate.declaration_date || new Date().toISOString().split('T')[0]}
              onChange={(e) => handleChange('declaration_date', e.target.value)}
              style={formStyles.input}
            />
            {errors.declaration_date && <span style={formStyles.errorMessage}>{errors.declaration_date}</span>}
          </div>
        </div>
      </div>

      {/* Report Authorised By Section (EICR Requirement) */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Report Authorised By (Qualified Supervisor)</h4>

        <div style={{
          backgroundColor: '#fff8e6',
          padding: '10px 15px',
          borderRadius: '6px',
          marginBottom: '15px',
          border: '1px solid #ffd966'
        }}>
          <p style={{ margin: 0, fontSize: '13px', color: '#664d00' }}>
            This section must be completed by a Qualified Supervisor (QS) who has reviewed and authorised this report.
          </p>
        </div>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Authoriser Name: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.authoriser_name || ''}
              onChange={(e) => handleChange('authoriser_name', e.target.value)}
              style={formStyles.input}
              placeholder="Enter QS full name"
            />
            {errors.authoriser_name && <span style={formStyles.errorMessage}>{errors.authoriser_name}</span>}
          </div>

          <div>
            <label style={formStyles.label}>
              Position/Title: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.authoriser_position || ''}
              onChange={(e) => handleChange('authoriser_position', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., Qualified Supervisor"
            />
          </div>
        </div>

        <div style={{ ...formStyles.gridTwo, marginTop: '15px' }}>
          <div>
            <label style={formStyles.label}>Registration/Membership Number:</label>
            <input
              type="text"
              value={certificate.authoriser_registration || ''}
              onChange={(e) => handleChange('authoriser_registration', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., ECS Gold Card 123456"
            />
          </div>

          <div>
            <label style={formStyles.label}>Scheme:</label>
            <select
              value={certificate.authoriser_scheme || ''}
              onChange={(e) => handleChange('authoriser_scheme', e.target.value)}
              style={formStyles.select}
            >
              <option value="">Select scheme</option>
              <option value="NICEIC">NICEIC</option>
              <option value="NAPIT">NAPIT</option>
              <option value="ELECSA">ELECSA</option>
              <option value="STROMA">STROMA</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div style={{ ...formStyles.gridTwo, marginTop: '15px' }}>
          <div>
            <label style={formStyles.label}>
              Authoriser Signature: <span style={formStyles.required}>*</span>
            </label>
            <div
              onClick={() => setShowAuthoriserSignature(true)}
              style={{
                width: '100%',
                height: '100px',
                border: `2px dashed ${certificate.authoriser_signature ? cssVar.accent : cssVar.border}`,
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: certificate.authoriser_signature ? '#fff' : '#f9fafb',
                cursor: 'pointer',
                overflow: 'hidden'
              }}
            >
              {certificate.authoriser_signature ? (
                <img
                  src={certificate.authoriser_signature}
                  alt="Authoriser signature"
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
              ) : (
                <span style={{ color: '#6b7280', fontSize: '14px' }}>Click to sign</span>
              )}
            </div>
            {errors.authoriser_signature && <span style={formStyles.errorMessage}>{errors.authoriser_signature}</span>}
          </div>

          <div>
            <label style={formStyles.label}>
              Date of Authorisation: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="date"
              value={certificate.authoriser_date || ''}
              onChange={(e) => handleChange('authoriser_date', e.target.value)}
              style={formStyles.input}
            />
            {errors.authoriser_date && <span style={formStyles.errorMessage}>{errors.authoriser_date}</span>}
          </div>
        </div>
      </div>

      {/* Additional Recipients Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Report Copies Provided To</h4>

        <div style={formStyles.checkboxGroup}>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.copy_to_client || false}
              onChange={(e) => handleCheckboxChange('copy_to_client', e.target.checked)}
              style={formStyles.checkboxInput}
            />
            Client
          </label>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.copy_to_distributor || false}
              onChange={(e) => handleCheckboxChange('copy_to_distributor', e.target.checked)}
              style={formStyles.checkboxInput}
            />
            Distribution Network Operator
          </label>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={certificate.copy_to_other || false}
              onChange={(e) => handleCheckboxChange('copy_to_other', e.target.checked)}
              style={formStyles.checkboxInput}
            />
            Other
          </label>
        </div>
        {certificate.copy_to_other && (
          <input
            type="text"
            value={certificate.copy_to_other_details || ''}
            onChange={(e) => handleChange('copy_to_other_details', e.target.value)}
            style={{ ...formStyles.input, marginTop: '10px' }}
            placeholder="Specify other recipients"
          />
        )}
      </div>

      {/* Inspector Signature Modal */}
      {showInspectorSignature && (
        <DigitalSignature
          onSave={handleInspectorSignatureSave}
          onCancel={() => setShowInspectorSignature(false)}
          initialSignature={certificate.signature}
          signatory={certificate.inspector_name || 'Inspector'}
        />
      )}

      {/* Authoriser Signature Modal */}
      {showAuthoriserSignature && (
        <DigitalSignature
          onSave={handleAuthoriserSignatureSave}
          onCancel={() => setShowAuthoriserSignature(false)}
          initialSignature={certificate.authoriser_signature}
          signatory={certificate.authoriser_name || 'Qualified Supervisor'}
        />
      )}
    </div>
  );
};
