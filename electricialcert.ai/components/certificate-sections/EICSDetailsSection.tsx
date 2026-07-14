import React from 'react';
import { EICSCertificate } from '../../types/certificates';

interface EICSDetailsSectionProps {
  certificate: EICSCertificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const EICSDetailsSection: React.FC<EICSDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const handleNewCircuitChange = (field: string, value: any) => {
    onFieldUpdate({
      new_circuit_details: {
        ...certificate.new_circuit_details,
        [field]: value
      }
    });
  };

  return (
    <div className="section-form">
      <h2>Circuit Details</h2>
      
      <div className="form-info">
        <p>This certificate is for single circuit or small installation work only.</p>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Circuit Reference <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors.circuit_reference ? 'error' : ''}`}
            value={certificate.circuit_reference || ''}
            onChange={(e) => handleChange('circuit_reference', e.target.value)}
            placeholder="e.g., A1, B2, etc."
          />
          {errors.circuit_reference && (
            <span className="form-error">{errors.circuit_reference}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Circuit Description <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors.circuit_description ? 'error' : ''}`}
            value={certificate.circuit_description || ''}
            onChange={(e) => handleChange('circuit_description', e.target.value)}
            placeholder="e.g., Kitchen ring main, Shower circuit"
          />
          {errors.circuit_description && (
            <span className="form-error">{errors.circuit_description}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>
          Extent of Installation <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.extent_of_installation ? 'error' : ''}`}
          value={certificate.extent_of_installation || ''}
          onChange={(e) => handleChange('extent_of_installation', e.target.value)}
          placeholder="Describe the extent of the electrical installation covered by this certificate"
          rows={3}
        />
        {errors.extent_of_installation && (
          <span className="form-error">{errors.extent_of_installation}</span>
        )}
      </div>

      <h3>New Circuit Details</h3>

      <div className="form-row">
        <div className="form-group">
          <label>
            From <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors['new_circuit_details.from'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.from || ''}
            onChange={(e) => handleNewCircuitChange('from', e.target.value)}
            placeholder="e.g., Consumer unit way 6"
          />
          {errors['new_circuit_details.from'] && (
            <span className="form-error">{errors['new_circuit_details.from']}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            To <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors['new_circuit_details.to'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.to || ''}
            onChange={(e) => handleNewCircuitChange('to', e.target.value)}
            placeholder="e.g., Kitchen sockets"
          />
          {errors['new_circuit_details.to'] && (
            <span className="form-error">{errors['new_circuit_details.to']}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Cable Type <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors['new_circuit_details.cable_type'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.cable_type || ''}
            onChange={(e) => handleNewCircuitChange('cable_type', e.target.value)}
          >
            <option value="">Select cable type...</option>
            <option value="Twin & Earth">Twin & Earth</option>
            <option value="3 Core & Earth">3 Core & Earth</option>
            <option value="SWA">SWA (Steel Wire Armoured)</option>
            <option value="MICC">MICC (Mineral Insulated)</option>
            <option value="FP200">FP200 (Fire Resistant)</option>
            <option value="Singles in Conduit">Singles in Conduit</option>
            <option value="Singles in Trunking">Singles in Trunking</option>
          </select>
          {errors['new_circuit_details.cable_type'] && (
            <span className="form-error">{errors['new_circuit_details.cable_type']}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Cable Size (mm²) <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors['new_circuit_details.cable_size'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.cable_size || ''}
            onChange={(e) => handleNewCircuitChange('cable_size', e.target.value)}
          >
            <option value="">Select cable size...</option>
            <option value="1.0">1.0 mm²</option>
            <option value="1.5">1.5 mm²</option>
            <option value="2.5">2.5 mm²</option>
            <option value="4.0">4.0 mm²</option>
            <option value="6.0">6.0 mm²</option>
            <option value="10.0">10.0 mm²</option>
            <option value="16.0">16.0 mm²</option>
            <option value="25.0">25.0 mm²</option>
          </select>
          {errors['new_circuit_details.cable_size'] && (
            <span className="form-error">{errors['new_circuit_details.cable_size']}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Reference Method <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors['new_circuit_details.reference_method'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.reference_method || ''}
            onChange={(e) => handleNewCircuitChange('reference_method', e.target.value)}
          >
            <option value="">Select reference method...</option>
            <option value="A">A - Enclosed in conduit in thermal insulation</option>
            <option value="B">B - Enclosed in conduit on wall</option>
            <option value="C">C - Clipped direct</option>
            <option value="100">100 - In contact with plasterboard ceiling covered by thermal insulation</option>
            <option value="101">101 - In contact with plasterboard ceiling covered by thermal insulation ≥100mm</option>
            <option value="102">102 - In stud wall with thermal insulation</option>
            <option value="103">103 - Surrounded by thermal insulation</option>
          </select>
          {errors['new_circuit_details.reference_method'] && (
            <span className="form-error">{errors['new_circuit_details.reference_method']}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Overcurrent Device <span className="required">*</span>
          </label>
          <input
            type="text"
            className={`form-input ${errors['new_circuit_details.overcurrent_device'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.overcurrent_device || ''}
            onChange={(e) => handleNewCircuitChange('overcurrent_device', e.target.value)}
            placeholder="e.g., Type B MCB"
          />
          {errors['new_circuit_details.overcurrent_device'] && (
            <span className="form-error">{errors['new_circuit_details.overcurrent_device']}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Rating (A) <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors['new_circuit_details.rating'] ? 'error' : ''}`}
            value={certificate.new_circuit_details?.rating || ''}
            onChange={(e) => handleNewCircuitChange('rating', e.target.value)}
          >
            <option value="">Select rating...</option>
            <option value="6">6A</option>
            <option value="10">10A</option>
            <option value="16">16A</option>
            <option value="20">20A</option>
            <option value="32">32A</option>
            <option value="40">40A</option>
            <option value="50">50A</option>
            <option value="63">63A</option>
          </select>
          {errors['new_circuit_details.rating'] && (
            <span className="form-error">{errors['new_circuit_details.rating']}</span>
          )}
        </div>
      </div>

      <h3>Test Results</h3>

      <div className="form-row">
        <div className="form-group">
          <label>
            Continuity of Protective Conductors (Ω) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            className={`form-input ${errors.continuity_protective_conductors ? 'error' : ''}`}
            value={certificate.continuity_protective_conductors || ''}
            onChange={(e) => handleChange('continuity_protective_conductors', parseFloat(e.target.value))}
            placeholder="0.00"
          />
          {errors.continuity_protective_conductors && (
            <span className="form-error">{errors.continuity_protective_conductors}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Insulation Resistance (MΩ) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            className={`form-input ${errors.insulation_resistance ? 'error' : ''}`}
            value={certificate.insulation_resistance || ''}
            onChange={(e) => handleChange('insulation_resistance', parseFloat(e.target.value))}
            placeholder="0.00"
          />
          {errors.insulation_resistance && (
            <span className="form-error">{errors.insulation_resistance}</span>
          )}
          <div className="form-hint">Minimum 1.0 MΩ</div>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Polarity <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.polarity ? 'error' : ''}`}
            value={certificate.polarity || ''}
            onChange={(e) => handleChange('polarity', e.target.value)}
          >
            <option value="">Select...</option>
            <option value="Correct">Correct</option>
            <option value="Incorrect">Incorrect</option>
          </select>
          {errors.polarity && (
            <span className="form-error">{errors.polarity}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Earth Fault Loop Impedance Zs (Ω) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            className={`form-input ${errors.earth_fault_loop_impedance ? 'error' : ''}`}
            value={certificate.earth_fault_loop_impedance || ''}
            onChange={(e) => handleChange('earth_fault_loop_impedance', parseFloat(e.target.value))}
            placeholder="0.00"
          />
          {errors.earth_fault_loop_impedance && (
            <span className="form-error">{errors.earth_fault_loop_impedance}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>RCD Operation Time (ms)</label>
        <input
          type="number"
          step="0.1"
          className="form-input"
          value={certificate.rcd_operation || ''}
          onChange={(e) => handleChange('rcd_operation', parseFloat(e.target.value))}
          placeholder="0.0"
        />
        <div className="form-hint">If RCD protection is provided</div>
      </div>
    </div>
  );
};