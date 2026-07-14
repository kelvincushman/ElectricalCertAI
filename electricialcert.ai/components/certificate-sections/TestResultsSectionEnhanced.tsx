import React, { useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { BoardsCircuitsManagerEnhanced } from '../BoardsCircuitsManagerEnhanced';

interface TestResultsSectionEnhancedProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export interface Board {
  id: string;
  // Basic Board Information
  db_name: string;
  supplied_from: string;
  supply_polarity_confirmed: boolean;
  location: string;
  no_of_ways: number;
  no_of_phases: number;
  phase_sequence_confirmed: boolean;
  
  // SPD Details
  spd_type_t1: boolean;
  spd_type_t2: boolean;
  spd_type_t3: boolean;
  spd_operation_confirmed: boolean;
  
  // Overcurrent Protective Device
  bs_en: string;
  rating_a: number;
  voltage_rating_v: number;
  
  // Measurements at Board
  zdb: number; // Distribution board impedance
  ipf: number; // Prospective fault current (kA)
  rcd_time: number; // RCD operating time (ms)
  
  // Circuits
  circuits: Circuit[];
}

export interface Circuit {
  id: string;
  board_id: string;
  position: number;
  circuit_number: string;
  designation: string;
  
  // Circuit Configuration (15 columns)
  no_of_points: string;
  wiring_type: string;
  live_conductor_mm2: string;
  cpc_mm2: string;
  length_m: string;
  bs_en: string;
  rating_a: string;
  short_circuit_capacity_ka: string;
  voltage_v: string;
  max_zs: number;
  rcd_type: string;
  rcd_rating_ma: string;
  
  // Test Results
  r1_r2?: number;
  zs?: number;
  insulation_resistance_l_l?: number;
  insulation_resistance_l_e?: number;
  insulation_resistance_l_n?: number;
  polarity?: 'Correct' | 'Incorrect' | 'N/A';
  rcd_time_x1?: number;
  rcd_time_x5?: number;
}

export const TestResultsSectionEnhanced: React.FC<TestResultsSectionEnhancedProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [boards, setBoards] = useState<Board[]>((certificate as any).boards || [{
    id: '1',
    db_name: 'Main DB',
    supplied_from: 'Meter',
    supply_polarity_confirmed: false,
    location: '',
    no_of_ways: 12,
    no_of_phases: 1,
    phase_sequence_confirmed: false,
    spd_type_t1: false,
    spd_type_t2: false,
    spd_type_t3: false,
    spd_operation_confirmed: false,
    bs_en: '',
    rating_a: 100,
    voltage_rating_v: 230,
    zdb: 0,
    ipf: 0,
    rcd_time: 0,
    circuits: []
  }]);

  const handleBoardsUpdate = (updatedBoards: Board[]) => {
    setBoards(updatedBoards);
    onFieldUpdate({ boards: updatedBoards });
  };

  if (certificate.type === 'MW') {
    // Simplified test results for Minor Works
    return (
      <div className="section-form">
        <h2>Test Results</h2>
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
      </div>
    );
  }

  // Full test results for EICR and EIC with enhanced board management
  return (
    <div className="section-form">
      <h2>Test Results - Distribution Boards & Circuits</h2>
      
      <BoardsCircuitsManagerEnhanced
        boards={boards}
        onBoardsUpdate={handleBoardsUpdate}
        certificateType={certificate.type}
      />

      <div className="form-info">
        <p>
          <strong>Quick Entry:</strong> Use voice commands like "Zs value is 0.84 ohms" or 
          "Insulation resistance all greater than 999"
        </p>
        <p>
          <strong>Photo Capture:</strong> Take a photo of your test instrument display for automatic value extraction
        </p>
        <p>
          <strong>Circuit Templates:</strong> Select circuits and use the auto-populate buttons to quickly fill common circuit types
        </p>
      </div>
    </div>
  );
};