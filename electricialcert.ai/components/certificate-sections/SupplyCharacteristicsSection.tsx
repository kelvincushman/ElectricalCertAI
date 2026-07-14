import React from 'react';
import { CertificateBase, EICRCertificate, EICCertificate } from '../../types/certificates';

interface SupplyCharacteristicsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const SupplyCharacteristicsSection: React.FC<SupplyCharacteristicsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const applyDomesticDefaults = () => {
    onFieldUpdate({
      supply_type: 'TN-C-S',
      nominal_voltage: 230,
      nominal_frequency: 50,
      main_switch_type: 'BS EN 60947-3',
      main_switch_rating: 100,
      main_switch_voltage_rating: 400,
    });
  };

  const applyCommercialDefaults = () => {
    onFieldUpdate({
      supply_type: 'TN-S',
      nominal_voltage: 400,
      nominal_frequency: 50,
      main_switch_type: 'BS EN 60947-3',
      main_switch_rating: 200,
      main_switch_voltage_rating: 400,
    });
  };

  const cert = certificate as EICRCertificate | EICCertificate;

  return (
    <div className="section-form">
      <h2>Supply Characteristics & Earthing Arrangements</h2>
      
      <div className="preset-buttons">
        <button 
          type="button" 
          className="preset-btn"
          onClick={applyDomesticDefaults}
        >
          Apply Domestic Defaults
        </button>
        <button 
          type="button" 
          className="preset-btn"
          onClick={applyCommercialDefaults}
        >
          Apply Commercial Defaults
        </button>
      </div>
      
      <div className="form-group">
        <label>
          System Type <span className="required">*</span>
        </label>
        <select
          className={`form-input ${errors.supply_type ? 'error' : ''}`}
          value={cert.supply_type || ''}
          onChange={(e) => handleChange('supply_type', e.target.value)}
        >
          <option value="">Select system type...</option>
          <option value="TN-S">TN-S (Separate Earth)</option>
          <option value="TN-C-S">TN-C-S (PME)</option>
          <option value="TT">TT (Earth Electrode)</option>
          <option value="IT">IT (Isolated)</option>
          <option value="Other">Other</option>
        </select>
        {errors.supply_type && (
          <span className="form-error">{errors.supply_type}</span>
        )}
        <div className="form-hint">
          TN-S: Separate earth conductor | TN-C-S: Combined neutral/earth (PME) | TT: Local earth electrode
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Nominal Voltage (V) <span className="required">*</span>
          </label>
          <input
            type="number"
            className={`form-input ${errors.nominal_voltage ? 'error' : ''}`}
            value={cert.nominal_voltage || 230}
            onChange={(e) => handleChange('nominal_voltage', parseInt(e.target.value))}
            placeholder="230"
          />
          {errors.nominal_voltage && (
            <span className="form-error">{errors.nominal_voltage}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Nominal Frequency (Hz) <span className="required">*</span>
          </label>
          <input
            type="number"
            className={`form-input ${errors.nominal_frequency ? 'error' : ''}`}
            value={cert.nominal_frequency || 50}
            onChange={(e) => handleChange('nominal_frequency', parseInt(e.target.value))}
            placeholder="50"
          />
          {errors.nominal_frequency && (
            <span className="form-error">{errors.nominal_frequency}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Prospective Fault Current (kA) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.1"
            className={`form-input ${errors.prospective_fault_current ? 'error' : ''}`}
            value={cert.prospective_fault_current || ''}
            onChange={(e) => handleChange('prospective_fault_current', parseFloat(e.target.value))}
            placeholder="e.g., 6.0"
          />
          {errors.prospective_fault_current && (
            <span className="form-error">{errors.prospective_fault_current}</span>
          )}
          <div className="form-hint">
            Measured at origin of installation
          </div>
        </div>

        <div className="form-group">
          <label>
            External Ze (Ω) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            className={`form-input ${errors.external_earth_fault_loop_impedance ? 'error' : ''}`}
            value={cert.external_earth_fault_loop_impedance || ''}
            onChange={(e) => handleChange('external_earth_fault_loop_impedance', parseFloat(e.target.value))}
            placeholder="e.g., 0.35"
          />
          {errors.external_earth_fault_loop_impedance && (
            <span className="form-error">{errors.external_earth_fault_loop_impedance}</span>
          )}
          <div className="form-hint">
            External earth fault loop impedance
          </div>
        </div>
      </div>

      <h3>Main Switch/Isolator</h3>

      <div className="form-row">
        <div className="form-group">
          <label>
            Main Switch Type <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors.main_switch_type ? 'error' : ''}`}
            value={cert.main_switch_type || ''}
            onChange={(e) => handleChange('main_switch_type', e.target.value)}
            placeholder="e.g., Switch disconnector, MCB, MCCB"
          />
          {errors.main_switch_type && (
            <span className="form-error">{errors.main_switch_type}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Current Rating (A) <span className="required">*</span>
          </label>
          <input
            type="number"
            className={`form-input ${errors.main_switch_rating ? 'error' : ''}`}
            value={cert.main_switch_rating || ''}
            onChange={(e) => handleChange('main_switch_rating', parseInt(e.target.value))}
            placeholder="e.g., 100"
          />
          {errors.main_switch_rating && (
            <span className="form-error">{errors.main_switch_rating}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>Voltage Rating (V)</label>
        <input
          type="number"
          className="form-input"
          value={cert.main_switch_voltage_rating || 230}
          onChange={(e) => handleChange('main_switch_voltage_rating', parseInt(e.target.value))}
          placeholder="230/400"
        />
      </div>

      {certificate.type === 'EIC' && (
        <>
          <h3>Main Protective Device</h3>
          <div className="form-group">
            <label>Main Protective Device Details</label>
            <input
              type="text"
              className="form-input"
              value={(cert as EICCertificate).main_protective_device || ''}
              onChange={(e) => handleChange('main_protective_device', e.target.value)}
              placeholder="e.g., BS88-3 100A HRC fuse"
            />
          </div>
        </>
      )}

      <div className="form-info">
        <p>
          <strong>Voice Commands:</strong> Try saying "Supply type is TN-S" or "PFC is 6 kiloamps"
        </p>
      </div>
    </div>
  );
};