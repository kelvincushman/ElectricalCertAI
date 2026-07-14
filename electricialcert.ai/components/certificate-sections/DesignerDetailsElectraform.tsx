import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { AIAssistantButton } from './AIAssistantButton';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface DesignerDetailsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors?: Record<string, string>;
}

export const DesignerDetailsElectraform: React.FC<DesignerDetailsElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors = {}
}) => {
  const handleFieldChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const getValue = (field: string) => {
    return (certificate as any)[field] || '';
  };

  return (
    <div style={formStyles.container}>
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>DESIGNER DETAILS</h3>
      </div>

      {/* Designer Information */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Designer / Constructor Information</h4>
        
        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Designer Name: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={getValue('designer_name')}
              onChange={(e) => handleFieldChange('designer_name', e.target.value)}
              style={formStyles.input}
              placeholder="Enter designer name"
              required
            />
            {errors.designer_name && (
              <span style={formStyles.errorMessage}>{errors.designer_name}</span>
            )}
          </div>

          <div>
            <label style={formStyles.label}>
              Designer Company:
            </label>
            <input
              type="text"
              value={getValue('designer_company')}
              onChange={(e) => handleFieldChange('designer_company', e.target.value)}
              style={formStyles.input}
              placeholder="Enter company name"
            />
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Designer Address:
          </label>
          <textarea
            value={getValue('designer_address')}
            onChange={(e) => handleFieldChange('designer_address', e.target.value)}
            style={formStyles.textareaSmall}
            placeholder="Enter designer address"
          />
        </div>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Designer Postcode:
            </label>
            <input
              type="text"
              value={getValue('designer_postcode')}
              onChange={(e) => handleFieldChange('designer_postcode', e.target.value)}
              style={formStyles.input}
              placeholder="Enter postcode"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Designer Phone:
            </label>
            <input
              type="tel"
              value={getValue('designer_phone')}
              onChange={(e) => handleFieldChange('designer_phone', e.target.value)}
              style={formStyles.input}
              placeholder="Enter phone number"
            />
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Designer Email:
          </label>
          <input
            type="email"
            value={getValue('designer_email')}
            onChange={(e) => handleFieldChange('designer_email', e.target.value)}
            style={formStyles.input}
            placeholder="Enter email address"
          />
        </div>
      </div>

      {/* Design Details */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Design Details</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Design Date:
            </label>
            <input
              type="date"
              value={getValue('design_date')}
              onChange={(e) => handleFieldChange('design_date', e.target.value)}
              style={formStyles.input}
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Reference Standards:
            </label>
            <input
              type="text"
              value={getValue('reference_standards')}
              onChange={(e) => handleFieldChange('reference_standards', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., BS 7671:2018+A3:2024"
              defaultValue="BS 7671:2018+A3:2024"
            />
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Departures from BS 7671 (if any):
          </label>
          <textarea
            value={getValue('design_departures')}
            onChange={(e) => handleFieldChange('design_departures', e.target.value)}
            style={formStyles.textarea}
            placeholder="List any departures from BS 7671 or enter 'None'"
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Risk Assessment Attached:
          </label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="risk_assessment"
                value="yes"
                checked={getValue('risk_assessment_attached') === 'yes'}
                onChange={(e) => handleFieldChange('risk_assessment_attached', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Yes
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="risk_assessment"
                value="no"
                checked={getValue('risk_assessment_attached') === 'no'}
                onChange={(e) => handleFieldChange('risk_assessment_attached', e.target.value)}
                style={formStyles.checkboxInput}
              />
              No
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="risk_assessment"
                value="n/a"
                checked={getValue('risk_assessment_attached') === 'n/a'}
                onChange={(e) => handleFieldChange('risk_assessment_attached', e.target.value)}
                style={formStyles.checkboxInput}
              />
              N/A
            </label>
          </div>
        </div>
      </div>

      {/* Constructor Information (if different from designer) */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Constructor Information (if different from designer)</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.checkboxLabel}>
            <input
              type="checkbox"
              checked={getValue('constructor_different') === true}
              onChange={(e) => handleFieldChange('constructor_different', e.target.checked)}
              style={formStyles.checkboxInput}
            />
            Constructor is different from designer
          </label>
        </div>

        {getValue('constructor_different') && (
          <div>
            <div style={formStyles.gridTwo}>
              <div>
                <label style={formStyles.label}>
                  Constructor Name:
                </label>
                <input
                  type="text"
                  value={getValue('constructor_name')}
                  onChange={(e) => handleFieldChange('constructor_name', e.target.value)}
                  style={formStyles.input}
                  placeholder="Enter constructor name"
                />
              </div>

              <div>
                <label style={formStyles.label}>
                  Constructor Company:
                </label>
                <input
                  type="text"
                  value={getValue('constructor_company')}
                  onChange={(e) => handleFieldChange('constructor_company', e.target.value)}
                  style={formStyles.input}
                  placeholder="Enter company name"
                />
              </div>
            </div>

            <div style={formStyles.formGroup}>
              <label style={formStyles.label}>
                Constructor Address:
              </label>
              <textarea
                value={getValue('constructor_address')}
                onChange={(e) => handleFieldChange('constructor_address', e.target.value)}
                style={formStyles.textareaSmall}
                placeholder="Enter constructor address"
              />
            </div>
          </div>
        )}
      </div>

      {/* AI Assistant Button */}
      <AIAssistantButton
        sectionName="Designer Details"
        certificateType={certificate.type}
        certificateData={certificate}
        onFieldUpdate={onFieldUpdate}
        position="relative"
      />
    </div>
  );
};