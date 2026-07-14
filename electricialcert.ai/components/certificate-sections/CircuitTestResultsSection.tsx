import React, { useState, useEffect } from 'react';
import { CertificateBase, EICRCertificate, EICCertificate } from '../../types/certificates';
import { BoardsCircuitsManager } from '../BoardsCircuitsManager';
import { britishStandards, getStandardsByCategory } from '../../data/britishStandards';

interface CircuitTestResultsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const CircuitTestResultsSection: React.FC<CircuitTestResultsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [boards, setBoards] = useState((certificate as any).boards || [{
    id: '1',
    name: 'Main Board',
    location: 'Under stairs',
    ways: 12,
    main_switch_rating: 100,
    rcd_protection: 'Split',
    circuits: []
  }]);

  const [showBritishStandards, setShowBritishStandards] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState((certificate as any).applicable_standard || 'BS 7671:2018+A3:2024');

  useEffect(() => {
    onFieldUpdate({ 
      boards,
      applicable_standard: selectedStandard 
    });
  }, [boards, selectedStandard]);

  const handleBoardsUpdate = (updatedBoards: any[]) => {
    setBoards(updatedBoards);
  };

  const getCircuitTestResults = () => {
    const allCircuits: any[] = [];
    boards.forEach(board => {
      board.circuits.forEach((circuit: any) => {
        allCircuits.push({
          ...circuit,
          board_name: board.name,
          board_location: board.location
        });
      });
    });
    return allCircuits;
  };

  const updateCircuitTestResult = (boardId: string, circuitId: string, field: string, value: any) => {
    const updatedBoards = boards.map((board: any) => {
      if (board.id === boardId) {
        return {
          ...board,
          circuits: board.circuits.map((circuit: any) => {
            if (circuit.id === circuitId) {
              return {
                ...circuit,
                test_results: {
                  ...circuit.test_results,
                  [field]: value
                }
              };
            }
            return circuit;
          })
        };
      }
      return board;
    });
    setBoards(updatedBoards);
  };

  const circuits = getCircuitTestResults();
  const wiringRegulations = getStandardsByCategory('Wiring Regulations');

  return (
    <div className="section-form">
      <h2>Circuit Details & Test Results</h2>

      <div className="standard-selector">
        <div className="form-group">
          <label>Applicable British Standard</label>
          <div className="standard-input-group">
            <select
              className="form-input"
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
            >
              {wiringRegulations.map(standard => (
                <option key={standard.id} value={standard.code}>
                  {standard.code} - {standard.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-show-standards"
              onClick={() => setShowBritishStandards(!showBritishStandards)}
            >
              {showBritishStandards ? 'Hide' : 'Show'} All Standards
            </button>
          </div>
        </div>

        {showBritishStandards && (
          <div className="standards-reference">
            <h4>British Standards Reference</h4>
            {getStandardsByCategory('').map(category => {
              const standards = getStandardsByCategory(category);
              return (
                <div key={category} className="standards-category">
                  <h5>{category}</h5>
                  <ul>
                    {standards.map(standard => (
                      <li key={standard.id}>
                        <strong>{standard.code}</strong> - {standard.title}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BoardsCircuitsManager
        boards={boards}
        onBoardsUpdate={handleBoardsUpdate}
        certificateType={certificate.type}
      />

      {circuits.length > 0 && (
        <div className="test-results-table">
          <h3>Test Results</h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Board/Location</th>
                  <th>Ref</th>
                  <th>Circuit Description</th>
                  <th>R1+R2 (Ω)</th>
                  <th>Zs (Ω)</th>
                  <th>Insulation (MΩ)</th>
                  <th>Polarity</th>
                  {certificate.type === 'EICR' && <th>RCD (ms)</th>}
                </tr>
              </thead>
              <tbody>
                {circuits.map((circuit) => (
                  <tr key={`${circuit.board_id}-${circuit.id}`}>
                    <td className="board-info">
                      <div>{circuit.board_name}</div>
                      <div className="location">{circuit.board_location}</div>
                    </td>
                    <td>{circuit.reference}</td>
                    <td>{circuit.description}</td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        className="test-input"
                        value={circuit.test_results?.r1_r2 || ''}
                        onChange={(e) => updateCircuitTestResult(
                          circuit.board_id,
                          circuit.id,
                          'r1_r2',
                          parseFloat(e.target.value)
                        )}
                        placeholder="0.00"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        className="test-input"
                        value={circuit.test_results?.zs || ''}
                        onChange={(e) => updateCircuitTestResult(
                          circuit.board_id,
                          circuit.id,
                          'zs',
                          parseFloat(e.target.value)
                        )}
                        placeholder="0.00"
                      />
                      {circuit.max_zs && (
                        <div className="max-value">Max: {circuit.max_zs}</div>
                      )}
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        className="test-input"
                        value={circuit.test_results?.insulation_resistance || ''}
                        onChange={(e) => updateCircuitTestResult(
                          circuit.board_id,
                          circuit.id,
                          'insulation_resistance',
                          parseFloat(e.target.value)
                        )}
                        placeholder="0.00"
                      />
                    </td>
                    <td>
                      <select
                        className="test-input"
                        value={circuit.test_results?.polarity || 'Correct'}
                        onChange={(e) => updateCircuitTestResult(
                          circuit.board_id,
                          circuit.id,
                          'polarity',
                          e.target.value
                        )}
                      >
                        <option value="Correct">✓</option>
                        <option value="Incorrect">✗</option>
                        <option value="N/A">N/A</option>
                      </select>
                    </td>
                    {certificate.type === 'EICR' && (
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          className="test-input"
                          value={circuit.test_results?.rcd_time || ''}
                          onChange={(e) => updateCircuitTestResult(
                            circuit.board_id,
                            circuit.id,
                            'rcd_time',
                            parseFloat(e.target.value)
                          )}
                          placeholder="0.0"
                          disabled={!circuit.rcd_protected}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="test-notes">
        <h3>Additional Test Information</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label>Ze (External Earth Fault Loop Impedance)</label>
            <input
              type="number"
              step="0.01"
              className="form-input"
              value={(certificate as any).external_earth_fault_loop_impedance || ''}
              onChange={(e) => onFieldUpdate({ 
                external_earth_fault_loop_impedance: parseFloat(e.target.value) 
              })}
              placeholder="0.00 Ω"
            />
          </div>
          
          <div className="form-group">
            <label>PFC (Prospective Fault Current)</label>
            <input
              type="number"
              step="0.01"
              className="form-input"
              value={(certificate as any).prospective_fault_current || ''}
              onChange={(e) => onFieldUpdate({ 
                prospective_fault_current: parseFloat(e.target.value) 
              })}
              placeholder="0.00 kA"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Test Instruments Used</label>
          <textarea
            className="form-input"
            value={(certificate as any).test_instruments || ''}
            onChange={(e) => onFieldUpdate({ test_instruments: e.target.value })}
            placeholder="List test instruments with serial numbers and calibration dates"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label>Limitations</label>
          <textarea
            className="form-input"
            value={(certificate as any).test_limitations || ''}
            onChange={(e) => onFieldUpdate({ test_limitations: e.target.value })}
            placeholder="Note any limitations to testing (e.g., circuits not tested, access restrictions)"
            rows={3}
          />
        </div>
      </div>

      <style>{`
        .standard-selector {
          background: #f5f5f7;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 24px;
        }

        .standard-input-group {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .standard-input-group select {
          flex: 1;
        }

        .btn-show-standards {
          background: #007AFF;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          white-space: nowrap;
        }

        .btn-show-standards:hover {
          background: #0051D5;
        }

        .standards-reference {
          margin-top: 20px;
          max-height: 400px;
          overflow-y: auto;
          background: white;
          padding: 16px;
          border-radius: 8px;
        }

        .standards-category {
          margin-bottom: 24px;
        }

        .standards-category h5 {
          margin: 0 0 12px 0;
          color: #007AFF;
          font-size: 16px;
        }

        .standards-category ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .standards-category li {
          padding: 4px 0;
          font-size: 14px;
        }

        .test-results-table {
          margin-top: 32px;
        }

        .test-results-table h3 {
          margin: 0 0 16px 0;
          font-size: 20px;
        }

        .table-responsive {
          overflow-x: auto;
          margin: 0 -20px;
          padding: 0 20px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        th {
          background: #f5f5f7;
          padding: 12px;
          text-align: left;
          font-weight: 600;
          font-size: 14px;
          color: #1d1d1f;
          border-bottom: 2px solid #e5e5ea;
        }

        td {
          padding: 12px;
          border-bottom: 1px solid #e5e5ea;
        }

        tr:last-child td {
          border-bottom: none;
        }

        .board-info {
          font-size: 14px;
          color: #1d1d1f;
        }

        .board-info .location {
          font-size: 12px;
          color: #1a1a1a;
        }

        .test-input {
          width: 100%;
          min-width: 60px;
          padding: 6px 8px;
          border: 1px solid #d1d1d6;
          border-radius: 4px;
          font-size: 14px;
        }

        .test-input:focus {
          outline: none;
          border-color: #007AFF;
        }

        .max-value {
          font-size: 11px;
          color: #007AFF;
          margin-top: 2px;
        }

        .test-notes {
          margin-top: 32px;
        }

        .test-notes h3 {
          margin: 0 0 16px 0;
          font-size: 20px;
        }

        @media (max-width: 768px) {
          .standard-input-group {
            flex-direction: column;
          }
          
          .standard-input-group select,
          .btn-show-standards {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};