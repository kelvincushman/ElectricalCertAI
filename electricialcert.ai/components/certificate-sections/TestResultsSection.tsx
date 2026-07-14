import React, { useState } from 'react';
import { CertificateBase, TestResult } from '../../types/certificates';

interface TestResultsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const TestResultsSection: React.FC<TestResultsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [testResults, setTestResults] = useState<TestResult[]>(
    (certificate as any).test_results || [{
      id: '1',
      circuit_reference: '',
      circuit_description: '',
      r1_r2: undefined,
      zs: undefined,
      insulation_resistance_live_earth: undefined,
      polarity: 'Correct',
    }]
  );

  const handleTestResultChange = (index: number, field: string, value: any) => {
    const newResults = [...testResults];
    newResults[index] = {
      ...newResults[index],
      [field]: value
    };
    setTestResults(newResults);
    onFieldUpdate({ test_results: newResults });
  };

  const addTestResult = () => {
    const newResult: TestResult = {
      id: Date.now().toString(),
      circuit_reference: '',
      circuit_description: '',
      polarity: 'Correct',
    };
    const newResults = [...testResults, newResult];
    setTestResults(newResults);
    onFieldUpdate({ test_results: newResults });
  };

  const removeTestResult = (index: number) => {
    const newResults = testResults.filter((_, i) => i !== index);
    setTestResults(newResults);
    onFieldUpdate({ test_results: newResults });
  };

  return (
    <div className="section-form">
      <h2>Test Results</h2>
      
      {certificate.type === 'MW' ? (
        // Simplified test results for Minor Works
        <div className="test-results-simple">
          <h3>Circuit Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Circuit Reference</label>
              <input
                type="text"
                className="form-input"
                value={(certificate as any).circuit_reference || ''}
                onChange={(e) => onFieldUpdate({ circuit_reference: e.target.value })}
                placeholder="e.g., A1, B3"
              />
            </div>
            <div className="form-group">
              <label>Circuit Description</label>
              <input
                type="text"
                className="form-input"
                value={(certificate as any).circuit_description || ''}
                onChange={(e) => onFieldUpdate({ circuit_description: e.target.value })}
                placeholder="e.g., Kitchen sockets"
              />
            </div>
          </div>

          <h3>Test Values</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Zs (Ω) <span className="required">*</span></label>
              <input
                type="number"
                step="0.01"
                className={`form-input ${errors.earth_fault_loop_impedance ? 'error' : ''}`}
                value={(certificate as any).earth_fault_loop_impedance || ''}
                onChange={(e) => onFieldUpdate({ earth_fault_loop_impedance: parseFloat(e.target.value) })}
                placeholder="e.g., 0.84"
              />
              {errors.earth_fault_loop_impedance && (
                <span className="form-error">{errors.earth_fault_loop_impedance}</span>
              )}
            </div>
            <div className="form-group">
              <label>Polarity</label>
              <select
                className="form-input"
                value={(certificate as any).polarity_correct ? 'Correct' : 'Incorrect'}
                onChange={(e) => onFieldUpdate({ polarity_correct: e.target.value === 'Correct' })}
              >
                <option value="Correct">Correct</option>
                <option value="Incorrect">Incorrect</option>
              </select>
            </div>
          </div>

          <h3>Insulation Resistance</h3>
          <div className="form-row three-columns">
            <div className="form-group">
              <label>L-E (MΩ)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={(certificate as any).insulation_resistance_live_earth || ''}
                onChange={(e) => onFieldUpdate({ insulation_resistance_live_earth: parseFloat(e.target.value) })}
                placeholder=">999"
              />
            </div>
            <div className="form-group">
              <label>N-E (MΩ)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={(certificate as any).insulation_resistance_neutral_earth || ''}
                onChange={(e) => onFieldUpdate({ insulation_resistance_neutral_earth: parseFloat(e.target.value) })}
                placeholder=">999"
              />
            </div>
            <div className="form-group">
              <label>L-N (MΩ)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={(certificate as any).insulation_resistance_live_neutral || ''}
                onChange={(e) => onFieldUpdate({ insulation_resistance_live_neutral: parseFloat(e.target.value) })}
                placeholder=">999"
              />
            </div>
          </div>

          {(certificate as any).rcd_test_time && (
            <div className="form-group">
              <label>RCD Test Time (ms)</label>
              <input
                type="number"
                className="form-input"
                value={(certificate as any).rcd_test_time || ''}
                onChange={(e) => onFieldUpdate({ rcd_test_time: parseFloat(e.target.value) })}
                placeholder="e.g., 28"
              />
            </div>
          )}
        </div>
      ) : (
        // Full test results for EICR and EIC
        <div className="test-results-full">
          <div className="test-results-header">
            <h3>Circuit Test Results</h3>
            <button type="button" className="add-circuit-btn" onClick={addTestResult}>
              + Add Circuit
            </button>
          </div>

          {testResults.map((result, index) => (
            <div key={result.id} className="test-result-item">
              <div className="result-header">
                <h4>Circuit {index + 1}</h4>
                {testResults.length > 1 && (
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeTestResult(index)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Circuit Ref</label>
                  <input
                    type="text"
                    className="form-input"
                    value={result.circuit_reference}
                    onChange={(e) => handleTestResultChange(index, 'circuit_reference', e.target.value)}
                    placeholder="e.g., A1"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <input
                    type="text"
                    className="form-input"
                    value={result.circuit_description}
                    onChange={(e) => handleTestResultChange(index, 'circuit_description', e.target.value)}
                    placeholder="e.g., Downstairs sockets"
                  />
                </div>
              </div>

              <div className="form-row three-columns">
                <div className="form-group">
                  <label>R1+R2 (Ω)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-input"
                    value={result.r1_r2 || ''}
                    onChange={(e) => handleTestResultChange(index, 'r1_r2', parseFloat(e.target.value))}
                    placeholder="0.00"
                  />
                </div>
                <div className="form-group">
                  <label>Zs (Ω)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-input"
                    value={result.zs || ''}
                    onChange={(e) => handleTestResultChange(index, 'zs', parseFloat(e.target.value))}
                    placeholder="0.00"
                  />
                </div>
                <div className="form-group">
                  <label>Polarity</label>
                  <select
                    className="form-input"
                    value={result.polarity || 'Correct'}
                    onChange={(e) => handleTestResultChange(index, 'polarity', e.target.value)}
                  >
                    <option value="Correct">Correct</option>
                    <option value="Incorrect">Incorrect</option>
                    <option value="N/A">N/A</option>
                  </select>
                </div>
              </div>

              <h5>Insulation Resistance</h5>
              <div className="form-row three-columns">
                <div className="form-group">
                  <label>L-L (MΩ)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-input"
                    value={result.insulation_resistance_live_live || ''}
                    onChange={(e) => handleTestResultChange(index, 'insulation_resistance_live_live', parseFloat(e.target.value))}
                    placeholder=">999"
                  />
                </div>
                <div className="form-group">
                  <label>L-E (MΩ)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-input"
                    value={result.insulation_resistance_live_earth || ''}
                    onChange={(e) => handleTestResultChange(index, 'insulation_resistance_live_earth', parseFloat(e.target.value))}
                    placeholder=">999"
                  />
                </div>
                <div className="form-group">
                  <label>L-N (MΩ)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-input"
                    value={result.insulation_resistance_live_neutral || ''}
                    onChange={(e) => handleTestResultChange(index, 'insulation_resistance_live_neutral', parseFloat(e.target.value))}
                    placeholder=">999"
                  />
                </div>
              </div>

              {result.rcd_time_x1 !== undefined && (
                <>
                  <h5>RCD Test Times</h5>
                  <div className="form-row">
                    <div className="form-group">
                      <label>x1 (ms)</label>
                      <input
                        type="number"
                        className="form-input"
                        value={result.rcd_time_x1 || ''}
                        onChange={(e) => handleTestResultChange(index, 'rcd_time_x1', parseFloat(e.target.value))}
                        placeholder="0"
                      />
                    </div>
                    <div className="form-group">
                      <label>x5 (ms)</label>
                      <input
                        type="number"
                        className="form-input"
                        value={result.rcd_time_x5 || ''}
                        onChange={(e) => handleTestResultChange(index, 'rcd_time_x5', parseFloat(e.target.value))}
                        placeholder="0"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="form-info">
        <p>
          <strong>Quick Entry:</strong> Use voice commands like "Zs value is 0.84 ohms" or 
          "Insulation resistance all greater than 999"
        </p>
        <p>
          <strong>Photo Capture:</strong> Take a photo of your test instrument display for automatic value extraction
        </p>
      </div>
    </div>
  );
};