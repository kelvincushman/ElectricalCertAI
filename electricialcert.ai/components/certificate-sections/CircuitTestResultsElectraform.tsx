import React, { useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { BoardCircuitCamera } from '../BoardCircuitCamera';
import QuickAddCircuits from '../QuickAddCircuits';
import { CreatedCircuit } from '../../services/quickAddCircuitsService';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar } from '../../styles/theme';

interface CircuitTestResultsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

// Board/Distribution Board Information per BS7671
interface BoardInfo {
  id: string;
  db_name: string;
  supplied_from: string;
  location: string;
  no_of_ways: string;
  no_of_phases: string;
  polarity_confirmed: boolean;
  phase_sequence_confirmed: boolean;
  // SPD Details
  spd_t1: boolean;
  spd_t2: boolean;
  spd_t3: boolean;
  spd_operation_confirmed: boolean;
  // Main Protective Device
  main_bs_en: string;
  main_rating: string;
  main_voltage: string;
  // Measurements at Board
  zdb: string;
  ipf: string;
  main_rcd_time: string;
  // AI Captured Board Image (base64)
  boardImage?: string;
  capturedAt?: string;
}

// Circuit Test Result per BS7671
interface CircuitTest {
  id: string;
  circuitDesignation: string;
  circuitDescription: string;
  // Circuit Details (BS7671 required)
  wiring_type: string;
  no_of_points: string;
  live_mm2: string;
  cpc_mm2: string;
  length_m: string;
  // Protective Device Details
  protectiveDevice: string;
  bs_en: string;
  rating: string;
  short_circuit_ka: string;
  max_zs: string;
  // RCD Details
  rcdType: string;
  rcdRating: string;
  // Continuity Tests (Individual)
  r1: string;
  rn: string;
  r2: string;
  r1r2: string;
  // Ring Final Tests
  r1_end: string;
  rn_end: string;
  r2_end: string;
  // Earth Fault Loop Impedance
  zs: string;
  // Insulation Resistance
  ir_test_voltage: string;
  ir_ln: string;
  ir_le: string;
  ir_ne: string;
  // Polarity
  polarity: string;
  // RCD Tests
  rcdTime: string;
  rcd_5x_time: string;
  rcd_test_button: string;
  // Remarks
  remarks: string;
}

// Default empty board
const getDefaultBoard = (): BoardInfo => ({
  id: '1',
  db_name: '',
  supplied_from: '',
  location: '',
  no_of_ways: '',
  no_of_phases: '1',
  polarity_confirmed: false,
  phase_sequence_confirmed: false,
  spd_t1: false,
  spd_t2: false,
  spd_t3: false,
  spd_operation_confirmed: false,
  main_bs_en: '',
  main_rating: '',
  main_voltage: '',
  zdb: '',
  ipf: '',
  main_rcd_time: ''
});

// Default empty circuit
const getDefaultCircuit = (id: string): CircuitTest => ({
  id,
  circuitDesignation: '',
  circuitDescription: '',
  wiring_type: '',
  no_of_points: '',
  live_mm2: '',
  cpc_mm2: '',
  length_m: '',
  protectiveDevice: '',
  bs_en: '',
  rating: '',
  short_circuit_ka: '',
  max_zs: '',
  rcdType: '',
  rcdRating: '',
  r1: '',
  rn: '',
  r2: '',
  r1r2: '',
  r1_end: '',
  rn_end: '',
  r2_end: '',
  zs: '',
  ir_test_voltage: '500',
  ir_ln: '',
  ir_le: '',
  ir_ne: '',
  polarity: '',
  rcdTime: '',
  rcd_5x_time: '',
  rcd_test_button: '',
  remarks: ''
});

// View modes for mobile-friendly table display
type TableViewMode = 'details' | 'tests';

export const CircuitTestResultsElectraform: React.FC<CircuitTestResultsElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  // Board state
  const [board, setBoard] = useState<BoardInfo>(
    certificate.board_info || getDefaultBoard()
  );

  // Circuits state
  const [circuits, setCircuits] = useState<CircuitTest[]>(
    certificate.circuit_tests || [getDefaultCircuit('1')]
  );

  const [cameraOpen, setCameraOpen] = useState(false);
  const [showBoardDetails, setShowBoardDetails] = useState(true);
  const [tableViewMode, setTableViewMode] = useState<TableViewMode>('tests');
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  // Handle board field changes
  const handleBoardChange = (field: keyof BoardInfo, value: any) => {
    const updatedBoard = { ...board, [field]: value };
    setBoard(updatedBoard);
    onFieldUpdate({ board_info: updatedBoard });
  };

  const handleCircuitChange = (index: number, field: keyof CircuitTest, value: string) => {
    const updatedCircuits = [...circuits];
    updatedCircuits[index] = { ...updatedCircuits[index], [field]: value };
    setCircuits(updatedCircuits);
    onFieldUpdate({ circuit_tests: updatedCircuits });
  };

  const addCircuit = () => {
    const newCircuit = getDefaultCircuit((circuits.length + 1).toString());
    const updatedCircuits = [...circuits, newCircuit];
    setCircuits(updatedCircuits);
    onFieldUpdate({ circuit_tests: updatedCircuits });
  };

  // Handle adding a circuit from Quick Add
  const handleQuickAddCircuit = (createdCircuit: CreatedCircuit) => {
    const newCircuit: CircuitTest = {
      id: (circuits.length + 1).toString(),
      circuitDesignation: createdCircuit.circuit_designation,
      circuitDescription: createdCircuit.circuit_description,
      wiring_type: createdCircuit.wiring_type || '',
      no_of_points: createdCircuit.no_of_points?.toString() || '',
      live_mm2: createdCircuit.live_mm2,
      cpc_mm2: createdCircuit.cpc_mm2,
      length_m: '',
      protectiveDevice: createdCircuit.protective_device,
      bs_en: createdCircuit.bs_en,
      rating: createdCircuit.rating.toString(),
      short_circuit_ka: '',
      max_zs: createdCircuit.max_zs.toString(),
      rcdType: createdCircuit.rcd_type || '',
      rcdRating: createdCircuit.rcd_rating?.toString() || '',
      r1: '', rn: '', r2: '', r1r2: '',
      r1_end: '', rn_end: '', r2_end: '',
      zs: '',
      ir_test_voltage: '500',
      ir_ln: '', ir_le: '', ir_ne: '',
      polarity: '',
      rcdTime: '', rcd_5x_time: '', rcd_test_button: '',
      remarks: ''
    };
    const updatedCircuits = [...circuits, newCircuit];
    setCircuits(updatedCircuits);
    onFieldUpdate({ circuit_tests: updatedCircuits });
  };

  // Handle adding multiple circuits from Quick Add
  const handleQuickAddMultipleCircuits = (createdCircuits: CreatedCircuit[]) => {
    const newCircuits: CircuitTest[] = createdCircuits.map((createdCircuit, idx) => ({
      id: (circuits.length + idx + 1).toString(),
      circuitDesignation: createdCircuit.circuit_designation,
      circuitDescription: createdCircuit.circuit_description,
      wiring_type: createdCircuit.wiring_type || '',
      no_of_points: createdCircuit.no_of_points?.toString() || '',
      live_mm2: createdCircuit.live_mm2,
      cpc_mm2: createdCircuit.cpc_mm2,
      length_m: '',
      protectiveDevice: createdCircuit.protective_device,
      bs_en: createdCircuit.bs_en,
      rating: createdCircuit.rating.toString(),
      short_circuit_ka: '',
      max_zs: createdCircuit.max_zs.toString(),
      rcdType: createdCircuit.rcd_type || '',
      rcdRating: createdCircuit.rcd_rating?.toString() || '',
      r1: '', rn: '', r2: '', r1r2: '',
      r1_end: '', rn_end: '', r2_end: '',
      zs: '',
      ir_test_voltage: '500',
      ir_ln: '', ir_le: '', ir_ne: '',
      polarity: '',
      rcdTime: '', rcd_5x_time: '', rcd_test_button: '',
      remarks: ''
    }));
    const updatedCircuits = [...circuits, ...newCircuits];
    setCircuits(updatedCircuits);
    onFieldUpdate({ circuit_tests: updatedCircuits });
  };

  const removeCircuit = (index: number) => {
    if (circuits.length > 1) {
      const updatedCircuits = circuits.filter((_, i) => i !== index);
      setCircuits(updatedCircuits);
      onFieldUpdate({ circuit_tests: updatedCircuits });
    }
  };

  const handleCircuitsIdentified = (identifiedCircuits: any[], boardInfo: any) => {
    // Update board information if provided
    if (boardInfo) {
      const updatedBoard: BoardInfo = {
        ...board,
        db_name: boardInfo.boardName || board.db_name,
        location: boardInfo.location || board.location,
        no_of_ways: boardInfo.numberOfWays?.toString() || board.no_of_ways,
        main_rating: boardInfo.mainSwitch?.rating || board.main_rating,
        main_bs_en: boardInfo.mainSwitch?.type || board.main_bs_en,
        // Store the captured board image for later reference
        boardImage: boardInfo.boardImage || board.boardImage,
        capturedAt: boardInfo.capturedAt || board.capturedAt
      };
      setBoard(updatedBoard);
      onFieldUpdate({ board_info: updatedBoard });
    }

    // Filter out invalid/placeholder circuits and ensure unique descriptions
    const validCircuits = identifiedCircuits.filter(circuit => {
      const desc = circuit.description?.toLowerCase() || '';
      // Skip placeholder descriptions
      if (desc === '$!' || desc === '' || desc.includes('e.g.') || desc.includes('example')) {
        return false;
      }
      return true;
    });

    // Remove duplicates based on description (case insensitive)
    const seenDescriptions = new Set<string>();
    const uniqueCircuits = validCircuits.filter(circuit => {
      const descKey = (circuit.description || '').toLowerCase().trim();
      if (seenDescriptions.has(descKey)) {
        return false;
      }
      seenDescriptions.add(descKey);
      return true;
    });

    // Convert identified circuits to the correct format with SEQUENTIAL numbering
    const newCircuits: CircuitTest[] = uniqueCircuits.map((circuit, index) => {
      const circuitNumber = (index + 1).toString();
      const defaultCircuit = getDefaultCircuit(circuitNumber);
      return {
        ...defaultCircuit,
        circuitDesignation: circuitNumber, // Always use sequential numbering
        circuitDescription: circuit.description !== '$!' ? circuit.description : '',
        protectiveDevice: circuit.deviceType !== '$!' ? circuit.deviceType : 'MCB',
        bs_en: circuit.bsNumber !== '$!' ? circuit.bsNumber : '',
        rating: circuit.rating !== '$!' ? circuit.rating?.replace(/[^0-9]/g, '') || '' : '',
        rcdType: circuit.deviceType === 'RCBO' || circuit.deviceType === 'RCD' ? 'AC' : '',
        rcdRating: circuit.deviceType === 'RCBO' || circuit.deviceType === 'RCD' ? '30' : ''
      };
    });

    // If no valid circuits found, keep at least one default
    if (newCircuits.length === 0) {
      newCircuits.push(getDefaultCircuit('1'));
    }

    setCircuits(newCircuits);
    onFieldUpdate({ circuit_tests: newCircuits });
    setCameraOpen(false);
  };

  return (
    <div style={formStyles.container}>
      <div style={{ ...formStyles.sectionHeader, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={formStyles.sectionHeaderTitle}>SCHEDULE OF TEST RESULTS</h3>
      </div>

      {/* Board/Distribution Board Information Section */}
      <div style={formStyles.sectionBox}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h4 style={{ ...formStyles.subsectionHeader, borderBottom: 'none', paddingBottom: 0, margin: 0 }}>
            Distribution Board Details
          </h4>
          <button
            type="button"
            onClick={() => setShowBoardDetails(!showBoardDetails)}
            style={{
              ...formStyles.buttonSecondary,
              padding: '4px 12px',
              fontSize: '12px'
            }}
          >
            {showBoardDetails ? 'Hide Details' : 'Show Details'}
          </button>
        </div>

        {showBoardDetails && (
          <>
            {/* Basic Board Information */}
            <div style={formStyles.gridThree}>
              <div>
                <label style={formStyles.label}>DB Name:</label>
                <input
                  type="text"
                  value={board.db_name}
                  onChange={(e) => handleBoardChange('db_name', e.target.value)}
                  style={formStyles.input}
                  placeholder="e.g., DB-1, Main CU"
                />
              </div>
              <div>
                <label style={formStyles.label}>Location:</label>
                <input
                  type="text"
                  value={board.location}
                  onChange={(e) => handleBoardChange('location', e.target.value)}
                  style={formStyles.input}
                  placeholder="e.g., Under stairs"
                />
              </div>
              <div>
                <label style={formStyles.label}>Supplied From:</label>
                <input
                  type="text"
                  value={board.supplied_from}
                  onChange={(e) => handleBoardChange('supplied_from', e.target.value)}
                  style={formStyles.input}
                  placeholder="e.g., DNO cutout"
                />
              </div>
            </div>

            <div style={{ ...formStyles.gridThree, marginTop: '15px' }}>
              <div>
                <label style={formStyles.label}>No. of Ways:</label>
                <input
                  type="text"
                  value={board.no_of_ways}
                  onChange={(e) => handleBoardChange('no_of_ways', e.target.value)}
                  style={formStyles.input}
                  placeholder="e.g., 12"
                />
              </div>
              <div>
                <label style={formStyles.label}>No. of Phases:</label>
                <select
                  value={board.no_of_phases}
                  onChange={(e) => handleBoardChange('no_of_phases', e.target.value)}
                  style={formStyles.select}
                >
                  <option value="1">Single Phase</option>
                  <option value="3">Three Phase</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.polarity_confirmed}
                    onChange={(e) => handleBoardChange('polarity_confirmed', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Supply polarity confirmed
                </label>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.phase_sequence_confirmed}
                    onChange={(e) => handleBoardChange('phase_sequence_confirmed', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Phase sequence confirmed
                </label>
              </div>
            </div>

            {/* SPD Details */}
            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: cssVar.bgSecondary, borderRadius: '6px' }}>
              <label style={{ ...formStyles.label, marginBottom: '10px', display: 'block' }}>
                SPD (Surge Protection Device):
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.spd_t1}
                    onChange={(e) => handleBoardChange('spd_t1', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Type T1
                </label>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.spd_t2}
                    onChange={(e) => handleBoardChange('spd_t2', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Type T2
                </label>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.spd_t3}
                    onChange={(e) => handleBoardChange('spd_t3', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Type T3
                </label>
                <label style={{ ...formStyles.checkboxLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={board.spd_operation_confirmed}
                    onChange={(e) => handleBoardChange('spd_operation_confirmed', e.target.checked)}
                    style={formStyles.checkboxInput}
                  />
                  Operation status confirmed
                </label>
              </div>
            </div>

            {/* Main Protective Device */}
            <div style={{ marginTop: '20px' }}>
              <label style={{ ...formStyles.label, marginBottom: '10px', display: 'block', fontWeight: 'bold' }}>
                Main Protective Device:
              </label>
              <div style={formStyles.gridThree}>
                <div>
                  <label style={formStyles.label}>BS(EN):</label>
                  <select
                    value={board.main_bs_en}
                    onChange={(e) => handleBoardChange('main_bs_en', e.target.value)}
                    style={formStyles.select}
                  >
                    <option value="">Select...</option>
                    <option value="BS 1361">BS 1361</option>
                    <option value="BS 88-3">BS 88-3</option>
                    <option value="BS EN 60898-B">BS EN 60898-B</option>
                    <option value="BS EN 60898-C">BS EN 60898-C</option>
                    <option value="BS EN 60898-D">BS EN 60898-D</option>
                    <option value="BS EN 61009-B">BS EN 61009-B</option>
                    <option value="BS EN 61009-C">BS EN 61009-C</option>
                    <option value="BS EN 60947-2">BS EN 60947-2</option>
                  </select>
                </div>
                <div>
                  <label style={formStyles.label}>Rating (A):</label>
                  <input
                    type="text"
                    value={board.main_rating}
                    onChange={(e) => handleBoardChange('main_rating', e.target.value)}
                    style={formStyles.input}
                    placeholder="e.g., 100"
                  />
                </div>
                <div>
                  <label style={formStyles.label}>Voltage (V):</label>
                  <input
                    type="text"
                    value={board.main_voltage}
                    onChange={(e) => handleBoardChange('main_voltage', e.target.value)}
                    style={formStyles.input}
                    placeholder="e.g., 230"
                  />
                </div>
              </div>
            </div>

            {/* Measurements at Board */}
            <div style={{ marginTop: '20px' }}>
              <label style={{ ...formStyles.label, marginBottom: '10px', display: 'block', fontWeight: 'bold' }}>
                Measurements at Board:
              </label>
              <div style={formStyles.gridThree}>
                <div>
                  <label style={formStyles.label}>Zdb (Ω):</label>
                  <input
                    type="text"
                    value={board.zdb}
                    onChange={(e) => handleBoardChange('zdb', e.target.value)}
                    style={formStyles.input}
                    placeholder="e.g., 0.25"
                  />
                </div>
                <div>
                  <label style={formStyles.label}>Ipf (kA):</label>
                  <input
                    type="text"
                    value={board.ipf}
                    onChange={(e) => handleBoardChange('ipf', e.target.value)}
                    style={formStyles.input}
                    placeholder="e.g., 2.5"
                  />
                </div>
                <div>
                  <label style={formStyles.label}>Main RCD Time (ms):</label>
                  <input
                    type="text"
                    value={board.main_rcd_time}
                    onChange={(e) => handleBoardChange('main_rcd_time', e.target.value)}
                    style={formStyles.input}
                    placeholder="e.g., 18"
                  />
                </div>
              </div>
            </div>

            {/* AI Captured Board Image */}
            {board.boardImage && (
              <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #dee2e6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <label style={{ ...formStyles.label, margin: 0, fontWeight: 'bold' }}>
                    📸 AI Captured Board Image
                    {board.capturedAt && (
                      <span style={{ fontWeight: 'normal', fontSize: '12px', color: '#666', marginLeft: '10px' }}>
                        (Captured: {new Date(board.capturedAt).toLocaleString()})
                      </span>
                    )}
                  </label>
                  <button
                    type="button"
                    onClick={() => handleBoardChange('boardImage', undefined)}
                    style={{
                      padding: '4px 10px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove Image
                  </button>
                </div>
                <img
                  src={board.boardImage}
                  alt="Distribution Board"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '300px',
                    objectFit: 'contain',
                    borderRadius: '4px',
                    border: '1px solid #ccc'
                  }}
                  onClick={() => window.open(board.boardImage, '_blank')}
                  title="Click to view full size"
                />
              </div>
            )}
          </>
        )}
      </div>

      <div style={formStyles.sectionBox}>
        {/* Test Equipment Used - Accordion Style */}
        <div style={{ marginBottom: '25px' }}>
          <h4 style={formStyles.subsectionHeader}>
            Test Equipment Used
          </h4>

          {/* Accordion Instrument Selection */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* Multi-function Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.multifunction_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>Multi-function Tester</span>
                {certificate.multifunction_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.multifunction_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.multifunction_tester || ''}
                    onChange={(e) => onFieldUpdate({ multifunction_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="e.g., Megger MFT1741"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.multifunction_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ multifunction_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.multifunction_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ multifunction_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>

            {/* Continuity Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.continuity_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>Continuity Tester</span>
                {certificate.continuity_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.continuity_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.continuity_tester || ''}
                    onChange={(e) => onFieldUpdate({ continuity_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="Make/Model & Serial No."
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.continuity_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ continuity_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.continuity_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ continuity_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>

            {/* Insulation Resistance Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.insulation_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>Insulation Resistance Tester</span>
                {certificate.insulation_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.insulation_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.insulation_tester || ''}
                    onChange={(e) => onFieldUpdate({ insulation_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="Make/Model & Serial No."
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.insulation_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ insulation_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.insulation_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ insulation_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>

            {/* Loop Impedance Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.loop_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>Loop Impedance Tester</span>
                {certificate.loop_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.loop_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.loop_tester || ''}
                    onChange={(e) => onFieldUpdate({ loop_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="Make/Model & Serial No."
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.loop_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ loop_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.loop_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ loop_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>

            {/* RCD Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.rcd_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>RCD Tester</span>
                {certificate.rcd_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.rcd_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.rcd_tester || ''}
                    onChange={(e) => onFieldUpdate({ rcd_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="Make/Model & Serial No."
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.rcd_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ rcd_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.rcd_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ rcd_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>

            {/* Earth Electrode Tester Accordion */}
            <details style={{
              border: `1px solid ${cssVar.border}`,
              borderRadius: '6px',
              overflow: 'hidden',
              backgroundColor: cssVar.bgSecondary
            }}>
              <summary style={{
                padding: '12px 15px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: certificate.earth_electrode_tester ? cssVar.success + '20' : cssVar.bgTertiary,
                borderBottom: `1px solid ${cssVar.border}`
              }}>
                <span>Earth Electrode Tester</span>
                {certificate.earth_electrode_tester && (
                  <span style={{ fontSize: '12px', color: cssVar.success, fontWeight: 'normal' }}>
                    {certificate.earth_electrode_tester}
                  </span>
                )}
              </summary>
              <div style={{ padding: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', backgroundColor: '#fff' }}>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Make/Model & Serial No.</label>
                  <input
                    type="text"
                    value={certificate.earth_electrode_tester || ''}
                    onChange={(e) => onFieldUpdate({ earth_electrode_tester: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                    placeholder="Make/Model & Serial No."
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Last Calibration</label>
                  <input
                    type="date"
                    value={certificate.earth_electrode_tester_last_cal || ''}
                    onChange={(e) => onFieldUpdate({ earth_electrode_tester_last_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: cssVar.textMuted, display: 'block', marginBottom: '4px' }}>Next Calibration</label>
                  <input
                    type="date"
                    value={certificate.earth_electrode_tester_next_cal || ''}
                    onChange={(e) => onFieldUpdate({ earth_electrode_tester_next_cal: e.target.value })}
                    style={{ width: '100%', padding: '8px', border: `1px solid ${cssVar.border}`, borderRadius: '4px', color: '#000', backgroundColor: '#fff' }}
                  />
                </div>
              </div>
            </details>
          </div>

          <p style={{ fontSize: '11px', color: cssVar.textMuted, marginTop: '12px' }}>
            * All test instruments must be calibrated and within calibration validity period as per GS38
          </p>
        </div>

        {/* Circuit Test Results Table - BS7671 Compliant */}
        <div style={formStyles.divider}>
          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '10px' }}>
            <h4 style={{ ...formStyles.subsectionHeader, borderBottom: 'none', paddingBottom: 0, margin: 0 }}>
              Schedule of Circuit Details and Test Results
            </h4>
            {/* Action Buttons - Right Side - Emerald Theme */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setCameraOpen(true)}
                style={{
                  ...formStyles.buttonPrimary,
                  backgroundColor: '#10b981',
                  fontWeight: 'bold'
                }}
              >
                Fill with AI
              </button>
              <button
                onClick={() => setShowQuickAdd(true)}
                style={{
                  ...formStyles.buttonPrimary,
                  backgroundColor: '#10b981'
                }}
              >
                Quick Add
              </button>
              <button
                onClick={addCircuit}
                style={{
                  ...formStyles.buttonPrimary,
                  backgroundColor: '#10b981'
                }}
              >
                + Add Circuit
              </button>
            </div>
          </div>

          {/* View Toggle - Below Title on Left */}
          <div style={{ display: 'flex', marginBottom: '15px' }}>
            <div style={{
              display: 'flex',
              backgroundColor: cssVar.bgSecondary,
              borderRadius: '6px',
              padding: '4px',
              border: `1px solid ${cssVar.border}`
            }}>
              <button
                onClick={() => setTableViewMode('details')}
                style={{
                  padding: '6px 12px',
                  backgroundColor: tableViewMode === 'details' ? cssVar.primary : 'transparent',
                  color: tableViewMode === 'details' ? '#fff' : cssVar.text,
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: tableViewMode === 'details' ? 'bold' : 'normal'
                }}
              >
                Circuit Details
              </button>
              <button
                onClick={() => setTableViewMode('tests')}
                style={{
                  padding: '6px 12px',
                  backgroundColor: tableViewMode === 'tests' ? cssVar.primary : 'transparent',
                  color: tableViewMode === 'tests' ? '#fff' : cssVar.text,
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: tableViewMode === 'tests' ? 'bold' : 'normal'
                }}
              >
                Test Results
              </button>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', minWidth: tableViewMode === 'details' ? '1200px' : '1400px' }}>
              <thead>
                {/* Column Group Headers */}
                <tr style={{ backgroundColor: cssVar.bgTertiary }}>
                  {/* Circuit Info - Always Visible */}
                  <th colSpan={2} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#e3f2fd', position: 'sticky', left: 0, zIndex: 2 }}>Circuit</th>

                  {/* Details View Columns */}
                  {tableViewMode === 'details' && (
                    <>
                      <th colSpan={5} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#fff3e0' }}>Cable Details</th>
                      <th colSpan={4} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#e8f5e9' }}>Protective Device</th>
                      <th colSpan={2} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#fce4ec' }}>RCD</th>
                    </>
                  )}

                  {/* Test Results View Columns */}
                  {tableViewMode === 'tests' && (
                    <>
                      <th colSpan={4} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#f3e5f5' }}>Continuity (Ω)</th>
                      <th colSpan={3} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#ede7f6' }}>Ring Final (Ω)</th>
                      <th colSpan={2} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#e0f7fa' }}>Loop (Ω)</th>
                      <th colSpan={4} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#fff8e1' }}>IR (MΩ)</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#efebe9' }}>Pol</th>
                      <th colSpan={3} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#fce4ec' }}>RCD Test</th>
                    </>
                  )}
                  <th colSpan={2} style={{ border: `1px solid ${cssVar.border}`, padding: '8px', textAlign: 'center', backgroundColor: '#eceff1' }}>Notes</th>
                </tr>

                {/* Individual Column Headers */}
                <tr style={{ backgroundColor: cssVar.bgTertiary, fontSize: '11px' }}>
                  {/* Circuit Info - Always Visible */}
                  <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px', position: 'sticky', left: 0, backgroundColor: '#e3f2fd', zIndex: 2 }}>No.</th>
                  <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'left', minWidth: '120px', position: 'sticky', left: '50px', backgroundColor: '#e3f2fd', zIndex: 2 }}>Description</th>

                  {/* Details View Individual Columns */}
                  {tableViewMode === 'details' && (
                    <>
                      {/* Cable Details */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '70px' }}>Ref Method</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>Pts</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>Live mm²</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>CPC mm²</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>Length m</th>
                      {/* Protective Device */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '70px' }}>Type</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '85px' }}>BS(EN)</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>In (A)</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '45px' }}>kA</th>
                      {/* RCD */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>Type</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>IΔn mA</th>
                    </>
                  )}

                  {/* Test Results View Individual Columns */}
                  {tableViewMode === 'tests' && (
                    <>
                      {/* Continuity */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>R1</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>Rn</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>R2</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>R1+R2</th>
                      {/* Ring Final */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>r1</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>rn</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>r2</th>
                      {/* Loop */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>Zs</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '60px' }}>Max Zs</th>
                      {/* IR */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '50px' }}>Test V</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>L-N</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>L-E</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>N-E</th>
                      {/* Polarity */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '45px' }}>✓</th>
                      {/* RCD Test */}
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>1×IΔn ms</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '55px' }}>5×IΔn ms</th>
                      <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '45px' }}>Btn</th>
                    </>
                  )}

                  {/* Notes - Always Visible */}
                  <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'left', minWidth: '100px' }}>Remarks</th>
                  <th style={{ border: `1px solid ${cssVar.border}`, padding: '6px', textAlign: 'center', minWidth: '40px' }}>Del</th>
                </tr>
              </thead>
              <tbody>
                {circuits.map((circuit, index) => {
                  // Calculate Max Zs pass/fail
                  const zsValue = parseFloat(circuit.zs) || 0;
                  const maxZsValue = parseFloat(circuit.max_zs) || 0;
                  const zsPass = maxZsValue > 0 && zsValue > 0 ? zsValue <= maxZsValue * 0.8 : null;

                  return (
                    <tr key={circuit.id}>
                      {/* Circuit Info - Always Visible */}
                      <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', position: 'sticky', left: 0, backgroundColor: '#fff', zIndex: 1 }}>
                        <input
                          type="text"
                          value={circuit.circuitDesignation}
                          onChange={(e) => handleCircuitChange(index, 'circuitDesignation', e.target.value)}
                          style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', color: '#000', backgroundColor: '#fff' }}
                          placeholder="1"
                        />
                      </td>
                      <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', position: 'sticky', left: '50px', backgroundColor: '#fff', zIndex: 1 }}>
                        <input
                          type="text"
                          value={circuit.circuitDescription}
                          onChange={(e) => handleCircuitChange(index, 'circuitDescription', e.target.value)}
                          style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', color: '#000', backgroundColor: '#fff' }}
                          placeholder="e.g., Sockets"
                        />
                      </td>

                      {/* Details View Columns */}
                      {tableViewMode === 'details' && (
                        <>
                          {/* Cable Details */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.wiring_type}
                              onChange={(e) => handleCircuitChange(index, 'wiring_type', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="A">A</option>
                              <option value="B">B</option>
                              <option value="C">C</option>
                              <option value="100">100</option>
                              <option value="101">101</option>
                              <option value="102">102</option>
                              <option value="103">103</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.no_of_points} onChange={(e) => handleCircuitChange(index, 'no_of_points', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="4" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.live_mm2}
                              onChange={(e) => handleCircuitChange(index, 'live_mm2', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="1.0">1.0</option>
                              <option value="1.5">1.5</option>
                              <option value="2.5">2.5</option>
                              <option value="4.0">4.0</option>
                              <option value="6.0">6.0</option>
                              <option value="10.0">10.0</option>
                              <option value="16.0">16.0</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.cpc_mm2}
                              onChange={(e) => handleCircuitChange(index, 'cpc_mm2', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="1.0">1.0</option>
                              <option value="1.5">1.5</option>
                              <option value="2.5">2.5</option>
                              <option value="4.0">4.0</option>
                              <option value="6.0">6.0</option>
                              <option value="10.0">10.0</option>
                              <option value="16.0">16.0</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.length_m} onChange={(e) => handleCircuitChange(index, 'length_m', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="20" />
                          </td>
                          {/* Protective Device */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.protectiveDevice}
                              onChange={(e) => handleCircuitChange(index, 'protectiveDevice', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="MCB">MCB</option>
                              <option value="RCBO">RCBO</option>
                              <option value="Fuse">Fuse</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.bs_en}
                              onChange={(e) => handleCircuitChange(index, 'bs_en', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '10px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="60898-B">60898-B</option>
                              <option value="60898-C">60898-C</option>
                              <option value="60898-D">60898-D</option>
                              <option value="61009-B">61009-B</option>
                              <option value="61009-C">61009-C</option>
                              <option value="88-3">88-3</option>
                              <option value="1361">1361</option>
                              <option value="3036">3036</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.rating}
                              onChange={(e) => handleCircuitChange(index, 'rating', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="6">6</option>
                              <option value="10">10</option>
                              <option value="16">16</option>
                              <option value="20">20</option>
                              <option value="25">25</option>
                              <option value="32">32</option>
                              <option value="40">40</option>
                              <option value="50">50</option>
                              <option value="63">63</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.short_circuit_ka} onChange={(e) => handleCircuitChange(index, 'short_circuit_ka', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="6" />
                          </td>
                          {/* RCD */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.rcdType}
                              onChange={(e) => handleCircuitChange(index, 'rcdType', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="AC">AC</option>
                              <option value="A">A</option>
                              <option value="F">F</option>
                              <option value="B">B</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.rcdRating}
                              onChange={(e) => handleCircuitChange(index, 'rcdRating', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="10">10</option>
                              <option value="30">30</option>
                              <option value="100">100</option>
                              <option value="300">300</option>
                            </select>
                          </td>
                        </>
                      )}

                      {/* Test Results View Columns */}
                      {tableViewMode === 'tests' && (
                        <>
                          {/* Continuity */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.r1} onChange={(e) => handleCircuitChange(index, 'r1', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.12" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.rn} onChange={(e) => handleCircuitChange(index, 'rn', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.12" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.r2} onChange={(e) => handleCircuitChange(index, 'r2', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.25" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.r1r2} onChange={(e) => handleCircuitChange(index, 'r1r2', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.37" />
                          </td>
                          {/* Ring Final */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', backgroundColor: '#fafafa' }}>
                            <input type="text" value={circuit.r1_end} onChange={(e) => handleCircuitChange(index, 'r1_end', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.40" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', backgroundColor: '#fafafa' }}>
                            <input type="text" value={circuit.rn_end} onChange={(e) => handleCircuitChange(index, 'rn_end', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.40" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', backgroundColor: '#fafafa' }}>
                            <input type="text" value={circuit.r2_end} onChange={(e) => handleCircuitChange(index, 'r2_end', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.65" />
                          </td>
                          {/* Loop */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.zs} onChange={(e) => handleCircuitChange(index, 'zs', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="0.80" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input
                              type="text"
                              value={circuit.max_zs}
                              onChange={(e) => handleCircuitChange(index, 'max_zs', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '4px',
                                border: `1px solid ${zsPass === false ? '#f44336' : zsPass === true ? '#4caf50' : cssVar.border}`,
                                borderRadius: '3px',
                                fontSize: '12px',
                                textAlign: 'center',
                                color: '#000',
                                backgroundColor: zsPass === false ? '#ffebee' : zsPass === true ? '#e8f5e9' : '#fff'
                              }}
                              placeholder="1.37"
                            />
                          </td>
                          {/* IR */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.ir_test_voltage}
                              onChange={(e) => handleCircuitChange(index, 'ir_test_voltage', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="250">250</option>
                              <option value="500">500</option>
                              <option value="1000">1000</option>
                            </select>
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.ir_ln} onChange={(e) => handleCircuitChange(index, 'ir_ln', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder=">999" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.ir_le} onChange={(e) => handleCircuitChange(index, 'ir_le', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder=">999" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.ir_ne} onChange={(e) => handleCircuitChange(index, 'ir_ne', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder=">999" />
                          </td>
                          {/* Polarity */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.polarity}
                              onChange={(e) => handleCircuitChange(index, 'polarity', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="✓">✓</option>
                              <option value="X">X</option>
                              <option value="N/A">N/A</option>
                            </select>
                          </td>
                          {/* RCD Test */}
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.rcdTime} onChange={(e) => handleCircuitChange(index, 'rcdTime', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="18" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <input type="text" value={circuit.rcd_5x_time} onChange={(e) => handleCircuitChange(index, 'rcd_5x_time', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', textAlign: 'center', color: '#000', backgroundColor: '#fff' }} placeholder="12" />
                          </td>
                          <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                            <select
                              value={circuit.rcd_test_button}
                              onChange={(e) => handleCircuitChange(index, 'rcd_test_button', e.target.value)}
                              style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '11px', color: '#000', backgroundColor: '#fff' }}
                            >
                              <option value="">-</option>
                              <option value="✓">✓</option>
                              <option value="X">X</option>
                              <option value="N/A">N/A</option>
                            </select>
                          </td>
                        </>
                      )}

                      {/* Notes - Always Visible */}
                      <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px' }}>
                        <input type="text" value={circuit.remarks} onChange={(e) => handleCircuitChange(index, 'remarks', e.target.value)} style={{ width: '100%', padding: '4px', border: `1px solid ${cssVar.border}`, borderRadius: '3px', fontSize: '12px', color: '#000', backgroundColor: '#fff' }} placeholder="Notes" />
                      </td>
                      <td style={{ border: `1px solid ${cssVar.border}`, padding: '4px', textAlign: 'center' }}>
                        <button
                          onClick={() => removeCircuit(index)}
                          disabled={circuits.length === 1}
                          style={{
                            padding: '4px 8px',
                            backgroundColor: circuits.length === 1 ? cssVar.textMuted : cssVar.error,
                            color: 'white',
                            border: 'none',
                            borderRadius: '3px',
                            cursor: circuits.length === 1 ? 'not-allowed' : 'pointer',
                            fontSize: '12px',
                            opacity: circuits.length === 1 ? 0.5 : 1
                          }}
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '20px' }}>
            <p style={{ fontSize: '12px', color: cssVar.textMuted }}>
              <strong>Legend:</strong> {tableViewMode === 'details' ? (
                <>Ref Method = BS7671 Reference Method, Live mm² = Live conductor cross-section, CPC mm² = Circuit Protective Conductor cross-section, kA = Short circuit rating, IΔn = RCD rated residual operating current</>
              ) : (
                <>R1/Rn/R2 = Individual conductor resistances, r1/rn/r2 = Ring final end-to-end readings, Zs = Earth fault loop impedance (must be ≤80% of Max Zs), IR = Insulation Resistance (min 1.0MΩ), Btn = RCD test button function</>
              )}
            </p>
          </div>
        </div>
      </div>

      {cameraOpen && (
        <BoardCircuitCamera
          onCircuitsIdentified={handleCircuitsIdentified}
          onClose={() => setCameraOpen(false)}
          certificateId={certificate.id || ''}
          certificateType={certificate.type || ''}
        />
      )}

      {/* Quick Add Circuits Modal */}
      <QuickAddCircuits
        isOpen={showQuickAdd}
        onClose={() => setShowQuickAdd(false)}
        onAddCircuit={handleQuickAddCircuit}
        onAddMultipleCircuits={handleQuickAddMultipleCircuits}
        nextCircuitNumber={circuits.length + 1}
      />
    </div>
  );
};