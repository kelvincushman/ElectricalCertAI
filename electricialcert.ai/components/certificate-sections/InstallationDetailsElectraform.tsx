import React from 'react';
import { CertificateBase } from '../../types/certificates';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface InstallationDetailsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const InstallationDetailsElectraform: React.FC<InstallationDetailsElectraformProps> = ({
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
        <h3 style={formStyles.sectionHeaderTitle}>INSTALLATION DETAILS</h3>
      </div>

      {/* Occupier & Address Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Occupier Information</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Occupier (or person ordering work): <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            value={certificate.occupier || ''}
            onChange={(e) => handleChange('occupier', e.target.value)}
            style={formStyles.input}
            placeholder="Enter occupier name"
          />
          {errors.occupier && <span style={formStyles.errorMessage}>{errors.occupier}</span>}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Installation Address: <span style={formStyles.required}>*</span>
          </label>
          <textarea
            value={certificate.installation_address || ''}
            onChange={(e) => handleChange('installation_address', e.target.value)}
            style={formStyles.textarea}
            placeholder="Enter full installation address"
          />
          {errors.installation_address && <span style={formStyles.errorMessage}>{errors.installation_address}</span>}
        </div>
      </div>

      {/* Description of Installation Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Description of Installation</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Type of Premises: <span style={formStyles.required}>*</span>
          </label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.domestic || false}
                onChange={(e) => handleCheckboxChange('domestic', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Domestic
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.commercial || false}
                onChange={(e) => handleCheckboxChange('commercial', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Commercial
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.industrial || false}
                onChange={(e) => handleCheckboxChange('industrial', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Industrial
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.agricultural || false}
                onChange={(e) => handleCheckboxChange('agricultural', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Agricultural
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.horticultural || false}
                onChange={(e) => handleCheckboxChange('horticultural', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Horticultural
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.other_type || false}
                onChange={(e) => handleCheckboxChange('other_type', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Other
            </label>
          </div>

          {certificate.other_type && (
            <div style={{ marginTop: '10px' }}>
              <label style={formStyles.labelLight}>Specify Other Type:</label>
              <input
                type="text"
                value={certificate.other_description || ''}
                onChange={(e) => handleChange('other_description', e.target.value)}
                style={formStyles.input}
                placeholder="Please specify other type"
              />
            </div>
          )}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Extent of Installation Covered: <span style={formStyles.required}>*</span>
          </label>
          <div style={{ ...formStyles.checkboxGroup, marginBottom: '10px' }}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="extent"
                value="entire"
                checked={certificate.extent_of_installation === 'entire'}
                onChange={(e) => handleChange('extent_of_installation', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Entire installation
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="extent"
                value="part"
                checked={certificate.extent_of_installation === 'part'}
                onChange={(e) => handleChange('extent_of_installation', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Part of the installation
            </label>
          </div>

          {certificate.extent_of_installation === 'part' && (
            <textarea
              value={certificate.extent_details || ''}
              onChange={(e) => handleChange('extent_details', e.target.value)}
              style={formStyles.textareaSmall}
              placeholder="Specify which part of the installation is covered"
            />
          )}
        </div>
      </div>

      {/* System & Earthing Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>System Type & Earthing</h4>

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
              <option value="TN-C-S">TN-C-S</option>
              <option value="TT">TT</option>
              <option value="IT">IT</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label style={formStyles.label}>Number of Consumer Units/DBs:</label>
            <input
              type="text"
              value={certificate.consumer_units || ''}
              onChange={(e) => handleChange('consumer_units', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 1 x 18 way consumer unit"
            />
          </div>
        </div>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>Ze at Origin (Ohm):</label>
            <input
              type="text"
              value={certificate.ze_at_origin || ''}
              onChange={(e) => handleChange('ze_at_origin', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 0.35"
            />
          </div>
          <div>
            <label style={formStyles.label}>PFC (kA):</label>
            <input
              type="text"
              value={certificate.pfc || ''}
              onChange={(e) => handleChange('pfc', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 3.5"
            />
          </div>
        </div>
      </div>

      {/* Main Switch Details Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Main Switch Details</h4>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>Main Switch Type:</label>
            <select
              value={certificate.main_switch_type || ''}
              onChange={(e) => handleChange('main_switch_type', e.target.value)}
              style={formStyles.select}
            >
              <option value="">Select type</option>
              <option value="Switch disconnector">Switch disconnector</option>
              <option value="MCB">MCB</option>
              <option value="MCCB">MCCB</option>
              <option value="RCBO">RCBO</option>
              <option value="RCD">RCD</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label style={formStyles.label}>Rating (A):</label>
            <input
              type="text"
              value={certificate.main_switch_rating || ''}
              onChange={(e) => handleChange('main_switch_rating', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 100"
            />
          </div>

          <div>
            <label style={formStyles.label}>Voltage (V):</label>
            <input
              type="text"
              value={certificate.voltage || '230'}
              onChange={(e) => handleChange('voltage', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 230"
            />
          </div>
        </div>
      </div>

      {/* Supply Characteristics Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Supply Characteristics</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Supply Type:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="1-phase-2-wire"
                checked={certificate.supply_type === '1-phase-2-wire'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              1-phase, 2-wire
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="1-phase-3-wire"
                checked={certificate.supply_type === '1-phase-3-wire'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              1-phase, 3-wire
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="2-phase-3-wire"
                checked={certificate.supply_type === '2-phase-3-wire'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              2-phase, 3-wire
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="3-phase-3-wire"
                checked={certificate.supply_type === '3-phase-3-wire'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              3-phase, 3-wire
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="3-phase-4-wire"
                checked={certificate.supply_type === '3-phase-4-wire'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              3-phase, 4-wire
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="supply"
                value="other"
                checked={certificate.supply_type === 'other'}
                onChange={(e) => handleChange('supply_type', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Other
            </label>
          </div>
        </div>
      </div>

      {/* Protection Methods Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Protection Against Indirect Contact</h4>

        <div>
          <label style={formStyles.label}>Method of Protection:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.eebads || false}
                onChange={(e) => handleCheckboxChange('eebads', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              EEBADS
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.reduced_low_voltage || false}
                onChange={(e) => handleCheckboxChange('reduced_low_voltage', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Reduced low voltage
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.double_insulation || false}
                onChange={(e) => handleCheckboxChange('double_insulation', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Double/reinforced insulation
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.electrical_separation || false}
                onChange={(e) => handleCheckboxChange('electrical_separation', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Electrical separation
            </label>
          </div>
        </div>
      </div>

      {/* EICR-Specific: Installation History Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Installation History (EICR)</h4>

        <div style={formStyles.gridTwo}>
          <div>
            <label style={formStyles.label}>Estimated Age of Installation:</label>
            <input
              type="text"
              value={certificate.age_estimate || ''}
              onChange={(e) => handleChange('age_estimate', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 25 years"
            />
          </div>

          <div>
            <label style={formStyles.label}>Date of Previous Inspection:</label>
            <input
              type="date"
              value={certificate.prev_inspection_date || ''}
              onChange={(e) => handleChange('prev_inspection_date', e.target.value)}
              style={formStyles.input}
            />
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Evidence of Alterations or Additions:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="evidence_additions"
                value="yes"
                checked={certificate.evidence_additions === 'yes'}
                onChange={(e) => handleChange('evidence_additions', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Yes
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="evidence_additions"
                value="no"
                checked={certificate.evidence_additions === 'no'}
                onChange={(e) => handleChange('evidence_additions', e.target.value)}
                style={formStyles.checkboxInput}
              />
              No
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="radio"
                name="evidence_additions"
                value="unknown"
                checked={certificate.evidence_additions === 'unknown'}
                onChange={(e) => handleChange('evidence_additions', e.target.value)}
                style={formStyles.checkboxInput}
              />
              Unknown
            </label>
          </div>

          {certificate.evidence_additions === 'yes' && (
            <textarea
              value={certificate.evidence_additions_details || ''}
              onChange={(e) => handleChange('evidence_additions_details', e.target.value)}
              style={{ ...formStyles.textareaSmall, marginTop: '10px' }}
              placeholder="Describe the alterations or additions observed"
            />
          )}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Records Available from Previous Inspection:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.records_previous_cert || false}
                onChange={(e) => handleCheckboxChange('records_previous_cert', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Previous certificate/report
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.records_diagrams || false}
                onChange={(e) => handleCheckboxChange('records_diagrams', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Schematic diagrams
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.records_schedules || false}
                onChange={(e) => handleCheckboxChange('records_schedules', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Circuit schedules
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.records_none || false}
                onChange={(e) => handleCheckboxChange('records_none', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              None available
            </label>
          </div>
        </div>
      </div>

      {/* EICR-Specific: Purpose & Limitations Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Purpose & Scope of Report</h4>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Purpose of the Report:</label>
          <div style={formStyles.checkboxGroup}>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_landlord || false}
                onChange={(e) => handleCheckboxChange('purpose_landlord', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Landlord/Letting
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_mortgage || false}
                onChange={(e) => handleCheckboxChange('purpose_mortgage', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Mortgage/Insurance
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_sale || false}
                onChange={(e) => handleCheckboxChange('purpose_sale', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Property Sale
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_periodic || false}
                onChange={(e) => handleCheckboxChange('purpose_periodic', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Periodic Inspection
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_change_use || false}
                onChange={(e) => handleCheckboxChange('purpose_change_use', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Change of Use/Occupancy
            </label>
            <label style={formStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={certificate.purpose_other || false}
                onChange={(e) => handleCheckboxChange('purpose_other', e.target.checked)}
                style={formStyles.checkboxInput}
              />
              Other
            </label>
          </div>

          {certificate.purpose_other && (
            <input
              type="text"
              value={certificate.purpose_other_details || ''}
              onChange={(e) => handleChange('purpose_other_details', e.target.value)}
              style={{ ...formStyles.input, marginTop: '10px' }}
              placeholder="Specify other purpose"
            />
          )}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Agreed Limitations of the Inspection and Testing:
          </label>
          <textarea
            value={certificate.agreed_limitations || ''}
            onChange={(e) => handleChange('agreed_limitations', e.target.value)}
            style={formStyles.textarea}
            placeholder="e.g., Unable to inspect concealed wiring, loft access not available, floor void not accessible, etc."
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Operational Limitations (items that could not be verified):
          </label>
          <textarea
            value={certificate.operational_limitations || ''}
            onChange={(e) => handleChange('operational_limitations', e.target.value)}
            style={formStyles.textareaSmall}
            placeholder="e.g., Fire alarm system - specialist testing required, emergency lighting - requires isolation"
          />
        </div>
      </div>

      {/* Maximum Demand Section */}
      <div style={formStyles.sectionBox}>
        <h4 style={formStyles.subsectionHeader}>Maximum Demand</h4>

        <div style={formStyles.gridThree}>
          <div>
            <label style={formStyles.label}>Maximum Demand (Amps):</label>
            <input
              type="text"
              value={certificate.max_demand_amps || ''}
              onChange={(e) => handleChange('max_demand_amps', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 80"
            />
          </div>

          <div>
            <label style={formStyles.label}>Supply Protective Device (DNO):</label>
            <input
              type="text"
              value={certificate.supply_protective_device || ''}
              onChange={(e) => handleChange('supply_protective_device', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 100A BS 1361 Type II"
            />
          </div>

          <div>
            <label style={formStyles.label}>Supply Protective Device Rating (A):</label>
            <input
              type="text"
              value={certificate.supply_device_rating || ''}
              onChange={(e) => handleChange('supply_device_rating', e.target.value)}
              style={formStyles.input}
              placeholder="e.g., 100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
