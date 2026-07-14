import React from 'react';
import { SCCCertificate } from '../../types/certificates';

interface SCCDetailsSectionProps {
  certificate: SCCCertificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const SCCDetailsSection: React.FC<SCCDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const commonCircuitDesignations = [
    'Ring final circuit',
    'Radial final circuit',
    'Lighting circuit',
    'Cooker circuit',
    'Shower circuit',
    'Immersion heater',
    'Boiler circuit',
    'Outdoor circuit',
    'Garage circuit',
    'Shed/Outbuilding'
  ];

  return (
    <div className="section-form">
      <h2>Single Circuit Details</h2>
      
      <div className="form-info">
        <p>This certificate is for a single circuit installation only.</p>
      </div>

      <h3>Circuit Information</h3>

      <div className="form-group">
        <label>
          Circuit Designation <span className="required">*</span>
        </label>
        <div className="input-with-datalist">
          <input
            type="text"
            className={`form-input ${errors.circuit_designation ? 'error' : ''}`}
            value={certificate.circuit_designation || ''}
            onChange={(e) => handleChange('circuit_designation', e.target.value)}
            placeholder="e.g., Ring final circuit"
            list="circuit-designations"
          />
          <datalist id="circuit-designations">
            {commonCircuitDesignations.map(designation => (
              <option key={designation} value={designation} />
            ))}
          </datalist>
        </div>
        {errors.circuit_designation && (
          <span className="form-error">{errors.circuit_designation}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Cable Type <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.circuit_cable_type ? 'error' : ''}`}
            value={certificate.circuit_cable_type || ''}
            onChange={(e) => handleChange('circuit_cable_type', e.target.value)}
          >
            <option value="">Select cable type...</option>
            <option value="Twin & Earth">Twin & Earth</option>
            <option value="3 Core & Earth">3 Core & Earth</option>
            <option value="SWA 2 Core">SWA 2 Core</option>
            <option value="SWA 3 Core">SWA 3 Core</option>
            <option value="MICC">MICC (Mineral Insulated)</option>
            <option value="FP200">FP200 (Fire Resistant)</option>
            <option value="Singles in Conduit">Singles in Conduit</option>
            <option value="Singles in Trunking">Singles in Trunking</option>
            <option value="Flex">Flexible Cable</option>
          </select>
          {errors.circuit_cable_type && (
            <span className="form-error">{errors.circuit_cable_type}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Conductor Size (mm²) <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.circuit_conductor_size ? 'error' : ''}`}
            value={certificate.circuit_conductor_size || ''}
            onChange={(e) => handleChange('circuit_conductor_size', e.target.value)}
          >
            <option value="">Select size...</option>
            <option value="1.0">1.0 mm²</option>
            <option value="1.5">1.5 mm²</option>
            <option value="2.5">2.5 mm²</option>
            <option value="4.0">4.0 mm²</option>
            <option value="6.0">6.0 mm²</option>
            <option value="10.0">10.0 mm²</option>
            <option value="16.0">16.0 mm²</option>
            <option value="25.0">25.0 mm²</option>
            <option value="35.0">35.0 mm²</option>
            <option value="50.0">50.0 mm²</option>
          </select>
          {errors.circuit_conductor_size && (
            <span className="form-error">{errors.circuit_conductor_size}</span>
          )}
        </div>
      </div>

      <h3>Overcurrent Protection</h3>

      <div className="form-row">
        <div className="form-group">
          <label>
            Device Type <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.overcurrent_device_type ? 'error' : ''}`}
            value={certificate.overcurrent_device_type || ''}
            onChange={(e) => handleChange('overcurrent_device_type', e.target.value)}
          >
            <option value="">Select type...</option>
            <option value="MCB Type B">MCB Type B</option>
            <option value="MCB Type C">MCB Type C</option>
            <option value="MCB Type D">MCB Type D</option>
            <option value="RCBO Type B">RCBO Type B</option>
            <option value="RCBO Type C">RCBO Type C</option>
            <option value="BS 88 Fuse">BS 88 Fuse</option>
            <option value="BS 1361 Fuse">BS 1361 Fuse</option>
            <option value="BS 3036 Fuse">BS 3036 Fuse (Rewireable)</option>
          </select>
          {errors.overcurrent_device_type && (
            <span className="form-error">{errors.overcurrent_device_type}</span>
          )}
        </div>

        <div className="form-group">
          <label>
            Rating (A) <span className="required">*</span>
          </label>
          <select
            className={`form-input ${errors.overcurrent_device_rating ? 'error' : ''}`}
            value={certificate.overcurrent_device_rating || ''}
            onChange={(e) => handleChange('overcurrent_device_rating', parseInt(e.target.value))}
          >
            <option value="">Select rating...</option>
            <option value="6">6A</option>
            <option value="10">10A</option>
            <option value="16">16A</option>
            <option value="20">20A</option>
            <option value="25">25A</option>
            <option value="32">32A</option>
            <option value="40">40A</option>
            <option value="45">45A</option>
            <option value="50">50A</option>
            <option value="63">63A</option>
          </select>
          {errors.overcurrent_device_rating && (
            <span className="form-error">{errors.overcurrent_device_rating}</span>
          )}
        </div>
      </div>

      <h3>Test Results</h3>

      <div className="form-row">
        <div className="form-group">
          <label>
            Continuity R1+R2 (Ω) <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            className={`form-input ${errors.continuity_r1_r2 ? 'error' : ''}`}
            value={certificate.continuity_r1_r2 || ''}
            onChange={(e) => handleChange('continuity_r1_r2', parseFloat(e.target.value))}
            placeholder="0.00"
          />
          {errors.continuity_r1_r2 && (
            <span className="form-error">{errors.continuity_r1_r2}</span>
          )}
          <div className="form-hint">Ring final circuit: Enter highest value</div>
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
          <div className="form-hint">Minimum acceptable: 1.0 MΩ</div>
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
            <option value="N/A">N/A</option>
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

      <h3>RCD Protection (if applicable)</h3>

      <div className="form-row">
        <div className="form-group">
          <label>RCD Type</label>
          <select
            className="form-input"
            value={certificate.rcd_type || ''}
            onChange={(e) => handleChange('rcd_type', e.target.value)}
          >
            <option value="">No RCD / Select type...</option>
            <option value="30mA">30mA</option>
            <option value="100mA">100mA</option>
            <option value="300mA">300mA</option>
            <option value="10mA">10mA</option>
          </select>
        </div>

        <div className="form-group">
          <label>RCD Rating (A)</label>
          <select
            className="form-input"
            value={certificate.rcd_rating || ''}
            onChange={(e) => handleChange('rcd_rating', e.target.value ? parseInt(e.target.value) : undefined)}
          >
            <option value="">Select rating...</option>
            <option value="40">40A</option>
            <option value="63">63A</option>
            <option value="80">80A</option>
            <option value="100">100A</option>
          </select>
        </div>

        <div className="form-group">
          <label>RCD Test Time (ms)</label>
          <input
            type="number"
            step="0.1"
            className="form-input"
            value={certificate.rcd_test_time || ''}
            onChange={(e) => handleChange('rcd_test_time', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="0.0"
          />
          <div className="form-hint">At IΔn</div>
        </div>
      </div>

      <div className="calculation-info">
        <h4>Maximum Zs Values Reference</h4>
        <table className="zs-reference-table">
          <thead>
            <tr>
              <th>Device Type</th>
              <th>6A</th>
              <th>10A</th>
              <th>16A</th>
              <th>20A</th>
              <th>32A</th>
              <th>40A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Type B MCB</td>
              <td>7.67</td>
              <td>4.60</td>
              <td>2.87</td>
              <td>2.30</td>
              <td>1.44</td>
              <td>1.15</td>
            </tr>
            <tr>
              <td>Type C MCB</td>
              <td>3.83</td>
              <td>2.30</td>
              <td>1.44</td>
              <td>1.15</td>
              <td>0.72</td>
              <td>0.57</td>
            </tr>
          </tbody>
        </table>
      </div>

      <style>{`
        .input-with-datalist {
          position: relative;
        }

        .calculation-info {
          background: #f5f5f5;
          padding: 16px;
          border-radius: 8px;
          margin-top: 24px;
        }

        .calculation-info h4 {
          margin: 0 0 12px 0;
          font-size: 16px;
          color: #333;
        }

        .zs-reference-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        .zs-reference-table th,
        .zs-reference-table td {
          padding: 8px;
          text-align: center;
          border: 1px solid #ddd;
        }

        .zs-reference-table th {
          background: #e0e0e0;
          font-weight: 600;
        }

        .zs-reference-table tr:nth-child(even) {
          background: #fafafa;
        }

        .form-hint {
          font-size: 12px;
          color: #666;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};