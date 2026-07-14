import React, { useState, useEffect } from 'react';
import { CertificateBase } from '../../types/certificates';
import { 
  calculateR1R2, 
  calculateZs, 
  calculatePFC,
  calculateVoltageDrop,
  isVoltageDropAcceptable,
  getMaxZs,
  isZsCompliant,
  getMinimumCableSize,
  calculateMaxRa
} from '../../utils/electricalCalculations';

interface AutoCalculationsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const AutoCalculationsSection: React.FC<AutoCalculationsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors
}) => {
  const [calculations, setCalculations] = useState({
    r1r2Calculated: 0,
    zsCalculated: 0,
    pfcCalculated: 0,
    voltageDropCalculated: 0,
    maxZsAllowed: 0,
    zsCompliant: false,
    voltageDropCompliant: false,
    minCableSize: 0,
    maxRa: 0
  });

  // Input values
  const [inputs, setInputs] = useState({
    cableLength: 0,
    liveConductorSize: 2.5,
    cpcSize: 2.5,
    ze: 0.35,
    deviceType: 'MCB Type B',
    deviceRating: 32,
    loadCurrent: 20,
    nominalVoltage: 230,
    rcdRating: 30, // mA
    installationMethod: 'clipped',
    ambientTemp: 30
  });

  // Perform calculations whenever inputs change
  useEffect(() => {
    performCalculations();
  }, [inputs]);

  const performCalculations = () => {
    // Calculate R1+R2
    const r1r2 = calculateR1R2(
      inputs.cableLength,
      inputs.liveConductorSize,
      inputs.cpcSize
    );

    // Calculate Zs
    const zs = calculateZs(inputs.ze, r1r2);

    // Calculate PFC
    const pfc = calculatePFC(inputs.nominalVoltage, zs);

    // Calculate voltage drop
    const vDrop = calculateVoltageDrop(
      inputs.loadCurrent,
      inputs.cableLength,
      inputs.liveConductorSize
    );

    // Get max Zs
    const maxZs = getMaxZs(inputs.deviceType, inputs.deviceRating) || 0;

    // Check Zs compliance
    const zsCompliance = isZsCompliant(zs, inputs.deviceType, inputs.deviceRating);

    // Check voltage drop compliance
    const vDropOk = isVoltageDropAcceptable(vDrop, inputs.nominalVoltage);

    // Get minimum cable size
    const minCable = getMinimumCableSize(
      inputs.loadCurrent,
      inputs.installationMethod,
      inputs.ambientTemp
    );

    // Calculate max Ra for RCD
    const maxRa = calculateMaxRa(inputs.rcdRating / 1000); // Convert mA to A

    setCalculations({
      r1r2Calculated: r1r2,
      zsCalculated: zs,
      pfcCalculated: pfc,
      voltageDropCalculated: vDrop,
      maxZsAllowed: maxZs * 0.8, // Apply 0.8 factor
      zsCompliant: zsCompliance.compliant,
      voltageDropCompliant: vDropOk,
      minCableSize: minCable?.size || 0,
      maxRa: maxRa
    });

    // Update certificate with calculated values
    onFieldUpdate({
      calculated_r1_r2: r1r2.toFixed(3),
      calculated_zs: zs.toFixed(3),
      calculated_pfc: pfc.toFixed(2),
      calculated_voltage_drop: vDrop.toFixed(2),
      max_permitted_zs: (maxZs * 0.8).toFixed(3),
      calculations_compliant: zsCompliance.compliant && vDropOk
    });
  };

  const handleInputChange = (field: string, value: any) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="section-form auto-calculations">
      <h2>Automatic Calculations</h2>

      <div className="calculations-grid">
        {/* Input Section */}
        <div className="input-section">
          <h3>Circuit Parameters</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label>Cable Length (m)</label>
              <input
                type="number"
                className="form-input"
                value={inputs.cableLength}
                onChange={(e) => handleInputChange('cableLength', parseFloat(e.target.value) || 0)}
                step="0.1"
              />
            </div>
            
            <div className="form-group">
              <label>Ze (Ω)</label>
              <input
                type="number"
                className="form-input"
                value={inputs.ze}
                onChange={(e) => handleInputChange('ze', parseFloat(e.target.value) || 0)}
                step="0.01"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Live Conductor (mm²)</label>
              <select
                className="form-input"
                value={inputs.liveConductorSize}
                onChange={(e) => handleInputChange('liveConductorSize', parseFloat(e.target.value))}
              >
                <option value="1.0">1.0</option>
                <option value="1.5">1.5</option>
                <option value="2.5">2.5</option>
                <option value="4.0">4.0</option>
                <option value="6.0">6.0</option>
                <option value="10.0">10.0</option>
                <option value="16.0">16.0</option>
                <option value="25.0">25.0</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>CPC Size (mm²)</label>
              <select
                className="form-input"
                value={inputs.cpcSize}
                onChange={(e) => handleInputChange('cpcSize', parseFloat(e.target.value))}
              >
                <option value="1.0">1.0</option>
                <option value="1.5">1.5</option>
                <option value="2.5">2.5</option>
                <option value="4.0">4.0</option>
                <option value="6.0">6.0</option>
                <option value="10.0">10.0</option>
                <option value="16.0">16.0</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Device Type</label>
              <select
                className="form-input"
                value={inputs.deviceType}
                onChange={(e) => handleInputChange('deviceType', e.target.value)}
              >
                <option value="MCB Type B">MCB Type B</option>
                <option value="MCB Type C">MCB Type C</option>
                <option value="MCB Type D">MCB Type D</option>
                <option value="BS3036">BS3036 Fuse</option>
                <option value="BS88">BS88 Fuse</option>
                <option value="BS1361">BS1361 Fuse</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Rating (A)</label>
              <input
                type="number"
                className="form-input"
                value={inputs.deviceRating}
                onChange={(e) => handleInputChange('deviceRating', parseInt(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Load Current (A)</label>
              <input
                type="number"
                className="form-input"
                value={inputs.loadCurrent}
                onChange={(e) => handleInputChange('loadCurrent', parseFloat(e.target.value) || 0)}
                step="0.1"
              />
            </div>
            
            <div className="form-group">
              <label>RCD Rating (mA)</label>
              <select
                className="form-input"
                value={inputs.rcdRating}
                onChange={(e) => handleInputChange('rcdRating', parseInt(e.target.value))}
              >
                <option value="30">30</option>
                <option value="100">100</option>
                <option value="300">300</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="results-section">
          <h3>Calculated Results</h3>
          
          <div className="result-card">
            <div className="result-item">
              <span className="result-label">R1+R2</span>
              <span className="result-value">{calculations.r1r2Calculated.toFixed(3)} Ω</span>
            </div>
            
            <div className="result-item">
              <span className="result-label">Zs (Ze + R1+R2)</span>
              <span className={`result-value ${calculations.zsCompliant ? 'compliant' : 'non-compliant'}`}>
                {calculations.zsCalculated.toFixed(3)} Ω
              </span>
            </div>
            
            <div className="result-item">
              <span className="result-label">Max Permitted Zs</span>
              <span className="result-value">{calculations.maxZsAllowed.toFixed(3)} Ω</span>
            </div>
            
            <div className="result-item">
              <span className="result-label">PFC (Prospective Fault Current)</span>
              <span className="result-value">{calculations.pfcCalculated.toFixed(2)} kA</span>
            </div>
          </div>

          <div className="result-card">
            <div className="result-item">
              <span className="result-label">Voltage Drop</span>
              <span className={`result-value ${calculations.voltageDropCompliant ? 'compliant' : 'non-compliant'}`}>
                {calculations.voltageDropCalculated.toFixed(2)} V 
                ({((calculations.voltageDropCalculated / inputs.nominalVoltage) * 100).toFixed(1)}%)
              </span>
            </div>
            
            <div className="result-item">
              <span className="result-label">Max Voltage Drop (3%)</span>
              <span className="result-value">{(inputs.nominalVoltage * 0.03).toFixed(1)} V</span>
            </div>
          </div>

          <div className="result-card">
            <div className="result-item">
              <span className="result-label">Min Cable Size Required</span>
              <span className="result-value">{calculations.minCableSize} mm²</span>
            </div>
            
            <div className="result-item">
              <span className="result-label">Max Ra for RCD (TT System)</span>
              <span className="result-value">{calculations.maxRa.toFixed(0)} Ω</span>
            </div>
          </div>

          {/* Compliance Summary */}
          <div className="compliance-summary">
            <h4>Compliance Status</h4>
            <div className="compliance-item">
              <span className={`status-indicator ${calculations.zsCompliant ? 'pass' : 'fail'}`} />
              <span>Zs within limits</span>
            </div>
            <div className="compliance-item">
              <span className={`status-indicator ${calculations.voltageDropCompliant ? 'pass' : 'fail'}`} />
              <span>Voltage drop acceptable</span>
            </div>
            <div className="compliance-item">
              <span className={`status-indicator ${inputs.liveConductorSize >= calculations.minCableSize ? 'pass' : 'fail'}`} />
              <span>Cable size adequate</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .auto-calculations {
          max-width: 1200px;
        }

        .calculations-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          margin-top: 24px;
        }

        .input-section,
        .results-section {
          background: #f5f5f7;
          border-radius: 12px;
          padding: 24px;
        }

        .input-section h3,
        .results-section h3 {
          margin: 0 0 20px 0;
          font-size: 18px;
          color: #1d1d1f;
        }

        .result-card {
          background: white;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 16px;
        }

        .result-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #e5e5ea;
        }

        .result-item:last-child {
          border-bottom: none;
        }

        .result-label {
          color: #1a1a1a;
          font-size: 14px;
        }

        .result-value {
          font-size: 18px;
          font-weight: 600;
          color: #1d1d1f;
        }

        .result-value.compliant {
          color: #34C759;
        }

        .result-value.non-compliant {
          color: #FF3B30;
        }

        .compliance-summary {
          background: white;
          border-radius: 8px;
          padding: 16px;
        }

        .compliance-summary h4 {
          margin: 0 0 12px 0;
          font-size: 16px;
          color: #1d1d1f;
        }

        .compliance-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
        }

        .status-indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .status-indicator.pass {
          background: #34C759;
        }

        .status-indicator.fail {
          background: #FF3B30;
        }

        @media (max-width: 768px) {
          .calculations-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};