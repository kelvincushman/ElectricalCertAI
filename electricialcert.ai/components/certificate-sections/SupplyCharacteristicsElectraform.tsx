import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface SupplyCharacteristicsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const SupplyCharacteristicsElectraform: React.FC<SupplyCharacteristicsElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const handleCheckboxChange = (field: string, checked: boolean) => {
    onFieldUpdate({ [field]: checked });
  };

  return (
    <div style={formStyles.container}>
      {/* Main Header */}
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>SUPPLY CHARACTERISTICS AND EARTHING ARRANGEMENTS</h3>
      </div>

      {/* Earthing Arrangements Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Earthing Arrangements</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>
              System Type: <span style={formStyles.required}>*</span>
            </label>
            <select
              value={certificate.system_type || ''}
              onChange={(e) => handleChange('system_type', e.target.value)}
              style={formStyles.select}
            >
              <option value="">Select system type</option>
              <option value="TN-S">TN-S</option>
              <option value="TN-C-S">TN-C-S (PME)</option>
              <option value="TT">TT</option>
              <option value="IT">IT</option>
              <option value="Other">Other</option>
            </select>
            {errors.system_type && <span style={formStyles.errorMessage}>{errors.system_type}</span>}
          </div>

          <div>
            <label style={formStyles.label}>Earthing Conductor Size (mm²):</label>
            <input
              type="text"
              value={certificate.earthing_conductor_size || ''}
              onChange={(e) => handleChange('earthing_conductor_size', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 16"
            />
          </div>
        </div>

        <div style={{ marginTop: '15px' }}>
          <label style={formStyles.label}>Method of Earthing:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.earth_electrode || false}
                onChange={(e) => handleCheckboxChange('earth_electrode', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Earth electrode
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.distributors_facility || false}
                onChange={(e) => handleCheckboxChange('distributors_facility', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Distributor's facility
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.other_earthing || false}
                onChange={(e) => handleCheckboxChange('other_earthing', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Other (specify)
            </label>
          </div>
          {certificate.other_earthing && (
            <input
              type="text"
              value={certificate.other_earthing_details || ''}
              onChange={(e) => handleChange('other_earthing_details', e.target.value)}
              style={{ ...formStyles.input, marginTop: '10px' }}
              placeholder="Please specify other earthing method"
            />
          )}
        </div>
      </div>

      {/* Supply Parameters Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Supply Parameters at Origin of Installation</h4>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>
              Nominal Voltage U₀ (V): <span style={formStyles.required}>*</span>
            </label>
            <input
              type="text"
              value={certificate.nominal_voltage || '230'}
              onChange={(e) => handleChange('nominal_voltage', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 230"
            />
          </div>

          <div>
            <label style={formStyles.label}>Nominal Frequency (Hz):</label>
            <input
              type="text"
              value={certificate.nominal_frequency || '50'}
              onChange={(e) => handleChange('nominal_frequency', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 50"
            />
          </div>

          <div>
            <label style={formStyles.label}>External Loop Impedance Ze (Ω):</label>
            <input
              type="text"
              value={certificate.ze || ''}
              onChange={(e) => handleChange('ze', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 0.35"
            />
          </div>
        </div>

        <div style={{ ...formStyles.gridThree, marginTop: '15px' }}>
          <div>
            <label style={formStyles.label}>Prospective Fault Current Ipf (kA):</label>
            <input
              type="text"
              value={certificate.pfc || ''}
              onChange={(e) => handleChange('pfc', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 3.5"
            />
          </div>

          <div>
            <label style={formStyles.label}>Prospective Short Circuit Current Isc (kA):</label>
            <input
              type="text"
              value={certificate.pscc || ''}
              onChange={(e) => handleChange('pscc', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 6.0"
            />
          </div>

          <div>
            <label style={formStyles.label}>Nature of Supply:</label>
            <select
              value={certificate.nature_of_supply || ''}
              onChange={(e) => handleChange('nature_of_supply', e.target.value)}
              style={formStyles.select}
            >
              <option value="">Select...</option>
              <option value="AC">AC</option>
              <option value="DC">DC</option>
              <option value="3-phase AC">3-phase AC</option>
            </select>
          </div>
        </div>
      </div>

      {/* Supply Protective Device Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Supply Protective Device</h4>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>Type (BS/EN):</label>
            <select
              value={certificate.supply_protective_device_type || ''}
              onChange={(e) => handleChange('supply_protective_device_type', e.target.value)}
              style={formStyles.select}
            >
              <option value="">Select type</option>
              <option value="BS 1361">BS 1361</option>
              <option value="BS 88-3">BS 88-3</option>
              <option value="BS EN 60947-2">BS EN 60947-2</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label style={formStyles.label}>Rating (A):</label>
            <input
              type="text"
              value={certificate.supply_protective_device_rating || ''}
              onChange={(e) => handleChange('supply_protective_device_rating', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 100"
            />
          </div>

          <div>
            <label style={formStyles.label}>Short Circuit Capacity (kA):</label>
            <input
              type="text"
              value={certificate.supply_protective_device_capacity || ''}
              onChange={(e) => handleChange('supply_protective_device_capacity', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 15"
            />
          </div>
        </div>
      </div>

      {/* Main Protective Conductors Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Main Protective Conductors</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>Main Earthing Conductor (mm²):</label>
            <input
              type="text"
              value={certificate.main_earthing_conductor_size || ''}
              onChange={(e) => handleChange('main_earthing_conductor_size', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 16"
            />
          </div>

          <div>
            <label style={formStyles.label}>Main Protective Bonding Conductors (mm²):</label>
            <input
              type="text"
              value={certificate.main_bonding_conductor_size || ''}
              onChange={(e) => handleChange('main_bonding_conductor_size', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 10"
            />
          </div>
        </div>

        <div style={{ marginTop: '15px' }}>
          <label style={formStyles.label}>Main Protective Bonding Connected To:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_water || false}
                onChange={(e) => handleCheckboxChange('bonding_water', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Water pipes
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_gas || false}
                onChange={(e) => handleCheckboxChange('bonding_gas', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Gas pipes
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_oil || false}
                onChange={(e) => handleCheckboxChange('bonding_oil', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Oil pipes
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_structural_steel || false}
                onChange={(e) => handleCheckboxChange('bonding_structural_steel', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Structural steel
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_lightning_protection || false}
                onChange={(e) => handleCheckboxChange('bonding_lightning_protection', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Lightning protection
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.bonding_other || false}
                onChange={(e) => handleCheckboxChange('bonding_other', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Other services
            </label>
          </div>
          {certificate.bonding_other && (
            <input
              type="text"
              value={certificate.bonding_other_details || ''}
              onChange={(e) => handleChange('bonding_other_details', e.target.value)}
              style={{ ...formStyles.input, marginTop: '10px' }}
              placeholder="Specify other services"
            />
          )}
        </div>
      </div>
    </div>
  );
};
