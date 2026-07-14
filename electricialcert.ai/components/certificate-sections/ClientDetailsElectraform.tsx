import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface ClientDetailsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const ClientDetailsElectraform: React.FC<ClientDetailsElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  return (
    <div style={formStyles.container}>
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>CLIENT DETAILS</h3>
      </div>

      <div style={formStyles.sectionBox}>
        {/* Client Name */}
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Client Name: <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            value={certificate.client_name || ''}
            onChange={(e) => handleChange('client_name', e.target.value)}
            style={formStyles.input}
            placeholder="Enter client's full name"
          />
          {errors.client_name && <span style={formStyles.errorMessage}>{errors.client_name}</span>}
        </div>

        {/* Client Address - Separate Fields per BS7671 */}
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Street Address: <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            value={certificate.client_street || ''}
            onChange={(e) => handleChange('client_street', e.target.value)}
            style={formStyles.input}
            placeholder="Enter street address (number and street name)"
          />
        </div>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>
              Town/City: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.client_town || ''}
              onChange={(e) => handleChange('client_town', e.target.value)}
              style={formStyles.input}
              placeholder="Enter town/city"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              County:
            </label>
            <input
              type="text"
              value={certificate.client_county || ''}
              onChange={(e) => handleChange('client_county', e.target.value)}
              style={formStyles.input}
              placeholder="Enter county"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Postcode: <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.client_postcode || ''}
              onChange={(e) => handleChange('client_postcode', e.target.value)}
              style={{ ...formStyles.input, textTransform: 'uppercase' }}
              placeholder="e.g., SW1A 1AA"
            />
          </div>
        </div>

        {/* Legacy full address for backwards compatibility */}
        <input
          type="hidden"
          value={certificate.client_address || ''}
          onChange={(e) => handleChange('client_address', e.target.value)}
        />
        {errors.client_address && <span style={formStyles.errorMessage}>{errors.client_address}</span>}

        {/* Contact Details Row - Phone, Mobile, Email */}
        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>
              Telephone:
            </label>
            <input
              type="tel"
              value={certificate.client_phone || ''}
              onChange={(e) => handleChange('client_phone', e.target.value)}
              style={formStyles.input}
              placeholder="Landline number"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Mobile:
            </label>
            <input
              type="tel"
              value={certificate.client_mobile || ''}
              onChange={(e) => handleChange('client_mobile', e.target.value)}
              style={formStyles.input}
              placeholder="Mobile number"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Email Address:
            </label>
            <input
              type="email"
              value={certificate.client_email || ''}
              onChange={(e) => handleChange('client_email', e.target.value)}
              style={formStyles.input}
              placeholder="Enter email address"
            />
          </div>
        </div>

        {/* Occupier/Person Present */}
        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Occupier (if different from client):
            </label>
            <input
              type="text"
              value={certificate.occupier_name || ''}
              onChange={(e) => handleChange('occupier_name', e.target.value)}
              style={formStyles.input}
              placeholder="Name of occupier if different"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Person Present During Inspection:
            </label>
            <input
              type="text"
              value={certificate.person_present || ''}
              onChange={(e) => handleChange('person_present', e.target.value)}
              style={formStyles.input}
              placeholder="Name of person present"
            />
          </div>
        </div>

      </div>

      {/* Certificate Details */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Certificate Information</h4>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>
              Certificate Number:
            </label>
            <input
              type="text"
              value={certificate.certificate_number || ''}
              onChange={(e) => handleChange('certificate_number', e.target.value)}
              style={{ ...formStyles.input, backgroundColor: '#e9ecef' }}
              placeholder="Auto-generated"
              readOnly
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Issue Date:
            </label>
            <input
              type="date"
              value={certificate.issue_date || new Date().toISOString().split('T')[0]}
              onChange={(e) => handleChange('issue_date', e.target.value)}
              style={formStyles.input}
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Certificate Type:
            </label>
            <input
              type="text"
              value={certificate.type || ''}
              style={{ ...formStyles.input, backgroundColor: '#e9ecef' }}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Order Details (if applicable) */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Order Information</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              Order Number:
            </label>
            <input
              type="text"
              value={certificate.order_number || ''}
              onChange={(e) => handleChange('order_number', e.target.value)}
              style={formStyles.input}
              placeholder="Enter order number (if applicable)"
            />
          </div>

          <div>
            <label style={formStyles.label}>
              Reference Number:
            </label>
            <input
              type="text"
              value={certificate.reference_number || ''}
              onChange={(e) => handleChange('reference_number', e.target.value)}
              style={formStyles.input}
              placeholder="Enter reference number (if applicable)"
            />
          </div>
        </div>

        {/* Notes Section */}
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Additional Notes:
          </label>
          <textarea
            value={certificate.client_notes || ''}
            onChange={(e) => handleChange('client_notes', e.target.value)}
            style={formStyles.textareaSmall}
            placeholder="Any additional notes about the client or job"
          />
        </div>
      </div>
    </div>
  );
};