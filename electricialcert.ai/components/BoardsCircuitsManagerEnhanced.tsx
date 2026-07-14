import React, { useState } from 'react';
import { Board, Circuit } from './certificate-sections/TestResultsSectionEnhanced';
import { enhancedCircuitTemplates } from '../data/enhancedCircuitTemplates';
import { circuitBritishStandards as britishStandards } from '../data/circuitBritishStandards';
import QuickAddCircuits from './QuickAddCircuits';
import { CreatedCircuit } from '../services/quickAddCircuitsService';
import './BoardsCircuitsManagerEnhanced.css';

interface BoardsCircuitsManagerEnhancedProps {
  boards: Board[];
  onBoardsUpdate: (boards: Board[]) => void;
  certificateType: string;
}

export const BoardsCircuitsManagerEnhanced: React.FC<BoardsCircuitsManagerEnhancedProps> = ({
  boards,
  onBoardsUpdate,
  certificateType
}) => {
  const [selectedBoardId, setSelectedBoardId] = useState<string>(boards[0]?.id || '');
  const [selectedCircuits, setSelectedCircuits] = useState<Set<string>>(new Set());
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showReorderInterface, setShowReorderInterface] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [zsPreference, setZsPreference] = useState<'main' | 'rcbo' | '80percent'>('main');

  // Delete confirmation states
  const [deleteConfirm, setDeleteConfirm] = useState<{
    type: 'circuit' | 'board' | null;
    id: string;
    name: string;
  }>({ type: null, id: '', name: '' });

  const selectedBoard = boards.find(b => b.id === selectedBoardId);

  const addBoard = () => {
    const newBoard: Board = {
      id: Date.now().toString(),
      db_name: `Board ${boards.length + 1}`,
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
      bs_en: '61439-3',
      rating_a: 100,
      voltage_rating_v: 230,
      zdb: 0,
      ipf: 0,
      rcd_time: 0,
      circuits: []
    };
    onBoardsUpdate([...boards, newBoard]);
    setSelectedBoardId(newBoard.id);
  };

  const updateBoard = (boardId: string, updates: Partial<Board>) => {
    onBoardsUpdate(boards.map(board => 
      board.id === boardId ? { ...board, ...updates } : board
    ));
  };

  const deleteBoard = (boardId: string) => {
    if (boards.length > 1) {
      onBoardsUpdate(boards.filter(b => b.id !== boardId));
      if (selectedBoardId === boardId) {
        setSelectedBoardId(boards[0].id);
      }
    }
  };

  const addCircuit = (position: number) => {
    if (!selectedBoard) return;

    const newCircuit: Circuit = {
      id: Date.now().toString(),
      board_id: selectedBoard.id,
      position,
      circuit_number: position.toString(),
      designation: 'Spare',
      no_of_points: '-',
      wiring_type: '-',
      live_conductor_mm2: '',
      cpc_mm2: '',
      length_m: '',
      bs_en: '',
      rating_a: '',
      short_circuit_capacity_ka: '',
      voltage_v: '',
      max_zs: 0,
      rcd_type: '-',
      rcd_rating_ma: '-'
    };

    const updatedCircuits = [...selectedBoard.circuits.filter(c => c.position !== position), newCircuit];
    updateBoard(selectedBoard.id, { circuits: updatedCircuits });
  };

  const updateCircuit = (circuitId: string, updates: Partial<Circuit>) => {
    if (!selectedBoard) return;

    const updatedCircuits = selectedBoard.circuits.map(circuit =>
      circuit.id === circuitId ? { ...circuit, ...updates } : circuit
    );
    updateBoard(selectedBoard.id, { circuits: updatedCircuits });
  };

  const removeCircuit = (circuitId: string) => {
    if (!selectedBoard) return;

    updateBoard(selectedBoard.id, {
      circuits: selectedBoard.circuits.filter(c => c.id !== circuitId)
    });
  };

  // Get the next available circuit position
  const getNextAvailablePosition = (): number => {
    if (!selectedBoard) return 1;
    const usedPositions = new Set(selectedBoard.circuits.map(c => c.position));
    for (let i = 1; i <= selectedBoard.no_of_ways; i++) {
      if (!usedPositions.has(i)) return i;
    }
    return selectedBoard.circuits.length + 1;
  };

  // Handle adding a circuit from Quick Add modal
  const handleQuickAddCircuit = (createdCircuit: CreatedCircuit) => {
    if (!selectedBoard) return;

    const position = getNextAvailablePosition();
    if (position > selectedBoard.no_of_ways) {
      alert(`No available ways on this board. Max: ${selectedBoard.no_of_ways}`);
      return;
    }

    const newCircuit: Circuit = {
      id: Date.now().toString(),
      board_id: selectedBoard.id,
      position,
      circuit_number: createdCircuit.circuit_designation,
      designation: createdCircuit.circuit_description,
      no_of_points: createdCircuit.no_of_points?.toString() || '-',
      wiring_type: createdCircuit.wiring_type || '-',
      live_conductor_mm2: createdCircuit.live_mm2,
      cpc_mm2: createdCircuit.cpc_mm2,
      length_m: '',
      bs_en: createdCircuit.bs_en,
      rating_a: createdCircuit.rating.toString(),
      short_circuit_capacity_ka: '',
      voltage_v: '230',
      max_zs: createdCircuit.max_zs,
      rcd_type: createdCircuit.rcd_type || '-',
      rcd_rating_ma: createdCircuit.rcd_rating?.toString() || '-'
    };

    const updatedCircuits = [...selectedBoard.circuits, newCircuit];
    updateBoard(selectedBoard.id, { circuits: updatedCircuits });
  };

  // Handle adding multiple circuits from Quick Add modal
  const handleQuickAddMultipleCircuits = (createdCircuits: CreatedCircuit[]) => {
    if (!selectedBoard) return;

    let position = getNextAvailablePosition();
    const newCircuits: Circuit[] = [];

    for (const createdCircuit of createdCircuits) {
      if (position > selectedBoard.no_of_ways) {
        alert(`Only added ${newCircuits.length} circuits. Board is full (max ${selectedBoard.no_of_ways} ways).`);
        break;
      }

      newCircuits.push({
        id: (Date.now() + newCircuits.length).toString(),
        board_id: selectedBoard.id,
        position,
        circuit_number: position.toString(),
        designation: createdCircuit.circuit_description,
        no_of_points: createdCircuit.no_of_points?.toString() || '-',
        wiring_type: createdCircuit.wiring_type || '-',
        live_conductor_mm2: createdCircuit.live_mm2,
        cpc_mm2: createdCircuit.cpc_mm2,
        length_m: '',
        bs_en: createdCircuit.bs_en,
        rating_a: createdCircuit.rating.toString(),
        short_circuit_capacity_ka: '',
        voltage_v: '230',
        max_zs: createdCircuit.max_zs,
        rcd_type: createdCircuit.rcd_type || '-',
        rcd_rating_ma: createdCircuit.rcd_rating?.toString() || '-'
      });

      position++;
      // Skip to next available position
      const usedPositions = new Set([...selectedBoard.circuits.map(c => c.position), ...newCircuits.map(c => c.position)]);
      while (usedPositions.has(position) && position <= selectedBoard.no_of_ways) {
        position++;
      }
    }

    if (newCircuits.length > 0) {
      const updatedCircuits = [...selectedBoard.circuits, ...newCircuits];
      updateBoard(selectedBoard.id, { circuits: updatedCircuits });
    }
  };

  const toggleCircuitSelection = (circuitId: string) => {
    const newSelection = new Set(selectedCircuits);
    if (newSelection.has(circuitId)) {
      newSelection.delete(circuitId);
    } else {
      newSelection.add(circuitId);
    }
    setSelectedCircuits(newSelection);
  };

  const applyTemplateToSelected = (templateId: string) => {
    if (!selectedBoard || selectedCircuits.size === 0) return;

    const template = enhancedCircuitTemplates.find(t => t.id === templateId);
    if (!template) return;

    const updatedCircuits = selectedBoard.circuits.map(circuit => {
      if (selectedCircuits.has(circuit.id)) {
        return {
          ...circuit,
          designation: template.designation,
          no_of_points: template.no_of_points || circuit.no_of_points,
          wiring_type: template.wiring_type || circuit.wiring_type,
          live_conductor_mm2: template.live_conductor_mm2 || circuit.live_conductor_mm2,
          cpc_mm2: template.cpc_mm2 || circuit.cpc_mm2,
          bs_en: template.bs_en || circuit.bs_en,
          rating_a: template.rating_a || circuit.rating_a,
          short_circuit_capacity_ka: template.short_circuit_capacity_ka || circuit.short_circuit_capacity_ka,
          voltage_v: template.voltage_v || circuit.voltage_v,
          max_zs: template.max_zs || circuit.max_zs,
          rcd_type: template.rcd_type || circuit.rcd_type,
          rcd_rating_ma: template.rcd_rating_ma || circuit.rcd_rating_ma
        };
      }
      return circuit;
    });

    updateBoard(selectedBoard.id, { circuits: updatedCircuits });
    setSelectedCircuits(new Set());
  };

  const calculateMaxZs = (bsEn: string, rating: string): number => {
    // Simplified calculation - in production this would use BS 7671 tables
    const baseValues: Record<string, Record<string, number>> = {
      '60898-B': { '6': 7.67, '10': 4.6, '16': 2.87, '20': 2.3, '32': 1.44, '40': 1.15, '50': 0.92, '63': 0.73 },
      '60898-C': { '6': 3.83, '10': 2.3, '16': 1.44, '20': 1.15, '32': 0.72, '40': 0.57, '50': 0.46, '63': 0.36 },
      '60898-D': { '6': 1.92, '10': 1.15, '16': 0.72, '20': 0.57, '32': 0.36, '40': 0.29, '50': 0.23, '63': 0.18 }
    };

    const values = baseValues[bsEn];
    if (!values || !values[rating]) return 0;

    let value = values[rating];
    if (zsPreference === '80percent') {
      value = value * 0.8;
    }
    return Math.round(value * 100) / 100;
  };

  return (
    <div className="boards-circuits-manager-enhanced">
      <div className="manager-header">
        <h3>Distribution Boards</h3>
        <button className="btn-add-board" onClick={addBoard}>
          + Add Board
        </button>
      </div>

      {boards.length === 0 ? (
        <div className="empty-state">
          <p>No distribution boards configured.</p>
          <button className="btn-primary" onClick={addBoard}>
            Add First Board
          </button>
        </div>
      ) : (
        <>
          <div className="board-tabs">
            {boards.map(board => (
              <button
                key={board.id}
                className={`board-tab ${selectedBoardId === board.id ? 'active' : ''}`}
                onClick={() => setSelectedBoardId(board.id)}
              >
                {board.db_name}
              </button>
            ))}
          </div>

          {selectedBoard && (
            <div className="board-details">
              {/* Board Configuration Section */}
              <div className="board-config-section">
                <h4>Board Configuration</h4>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>DB Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={selectedBoard.db_name}
                      onChange={(e) => updateBoard(selectedBoard.id, { db_name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Supplied From</label>
                    <input
                      type="text"
                      className="form-input"
                      value={selectedBoard.supplied_from}
                      onChange={(e) => updateBoard(selectedBoard.id, { supplied_from: e.target.value })}
                      placeholder="e.g., Meter, Sub-main"
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      className="form-input"
                      value={selectedBoard.location}
                      onChange={(e) => updateBoard(selectedBoard.id, { location: e.target.value })}
                      placeholder="e.g., Under stairs, Garage"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>No. of Ways</label>
                    <select
                      className="form-input"
                      value={selectedBoard.no_of_ways}
                      onChange={(e) => updateBoard(selectedBoard.id, { no_of_ways: parseInt(e.target.value) })}
                    >
                      {[4, 6, 8, 10, 12, 16, 18, 24, 36, 48].map(ways => (
                        <option key={ways} value={ways}>{ways}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>No. of Phases</label>
                    <select
                      className="form-input"
                      value={selectedBoard.no_of_phases}
                      onChange={(e) => updateBoard(selectedBoard.id, { no_of_phases: parseInt(e.target.value) })}
                    >
                      <option value={1}>1 (Single Phase)</option>
                      <option value={3}>3 (Three Phase)</option>
                    </select>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.supply_polarity_confirmed}
                        onChange={(e) => updateBoard(selectedBoard.id, { supply_polarity_confirmed: e.target.checked })}
                      />
                      Supply Polarity Confirmed
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.phase_sequence_confirmed}
                        onChange={(e) => updateBoard(selectedBoard.id, { phase_sequence_confirmed: e.target.checked })}
                        disabled={selectedBoard.no_of_phases === 1}
                      />
                      Phase Sequence Confirmed
                    </label>
                  </div>
                </div>

                {/* SPD Section */}
                <h5>SPD (Surge Protection Device)</h5>
                <div className="form-row">
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.spd_type_t1}
                        onChange={(e) => updateBoard(selectedBoard.id, { spd_type_t1: e.target.checked })}
                      />
                      Type T1
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.spd_type_t2}
                        onChange={(e) => updateBoard(selectedBoard.id, { spd_type_t2: e.target.checked })}
                      />
                      Type T2
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.spd_type_t3}
                        onChange={(e) => updateBoard(selectedBoard.id, { spd_type_t3: e.target.checked })}
                      />
                      Type T3
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedBoard.spd_operation_confirmed}
                        onChange={(e) => updateBoard(selectedBoard.id, { spd_operation_confirmed: e.target.checked })}
                      />
                      SPD Operation Confirmed
                    </label>
                  </div>
                </div>

                {/* Overcurrent Protective Device */}
                <h5>Overcurrent Protective Device</h5>
                <div className="form-row">
                  <div className="form-group">
                    <label>BS(EN)</label>
                    <select
                      className="form-input"
                      value={selectedBoard.bs_en}
                      onChange={(e) => updateBoard(selectedBoard.id, { bs_en: e.target.value })}
                    >
                      <option value="">Select Standard</option>
                      {britishStandards.boards.map(std => (
                        <option key={std} value={std}>{std}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Rating (A)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={selectedBoard.rating_a}
                      onChange={(e) => updateBoard(selectedBoard.id, { rating_a: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Voltage Rating (V)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={selectedBoard.voltage_rating_v}
                      onChange={(e) => updateBoard(selectedBoard.id, { voltage_rating_v: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                {/* Measurements at Board */}
                <h5>Measurements at Board</h5>
                <div className="form-row">
                  <div className="form-group">
                    <label>Zdb (Ω)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-input"
                      value={selectedBoard.zdb}
                      onChange={(e) => updateBoard(selectedBoard.id, { zdb: parseFloat(e.target.value) })}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="form-group">
                    <label>Ipf (kA)</label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-input"
                      value={selectedBoard.ipf}
                      onChange={(e) => updateBoard(selectedBoard.id, { ipf: parseFloat(e.target.value) })}
                      placeholder="0.0"
                    />
                  </div>
                  <div className="form-group">
                    <label>IΔn (ms)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={selectedBoard.rcd_time}
                      onChange={(e) => updateBoard(selectedBoard.id, { rcd_time: parseFloat(e.target.value) })}
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              {/* Circuits Section */}
              <div className="circuits-section">
                <div className="circuits-header">
                  <h4>Circuits</h4>
                  <div className="circuit-controls">
                    <button
                      className="btn-primary"
                      onClick={() => setShowQuickAdd(true)}
                      style={{ backgroundColor: '#10b981', marginRight: '8px' }}
                    >
                      + Quick Add
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => setShowTemplateSelector(true)}
                      disabled={selectedCircuits.size === 0}
                    >
                      Apply Template
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => setShowReorderInterface(true)}
                    >
                      Re-order Circuits
                    </button>
                    <select 
                      className="zs-preference"
                      value={zsPreference}
                      onChange={(e) => setZsPreference(e.target.value as any)}
                    >
                      <option value="main">Use Main Switch/RCD values</option>
                      <option value="rcbo">Use RCBO values</option>
                      <option value="80percent">Use 80% values</option>
                    </select>
                  </div>
                </div>

                {/* Circuit Table */}
                <div className="circuits-table-wrapper">
                  <table className="circuits-table">
                    <thead>
                      <tr>
                        <th className="select-col"></th>
                        <th>Way</th>
                        <th>Circuit No.</th>
                        <th>Designation</th>
                        <th>Points</th>
                        <th>Wiring</th>
                        <th>Live (mm²)</th>
                        <th>CPC (mm²)</th>
                        <th>Length (m)</th>
                        <th>BS(EN)</th>
                        <th>Rating (A)</th>
                        <th>kA</th>
                        <th>V</th>
                        <th>Max Zs (Ω)</th>
                        <th>RCD Type</th>
                        <th>IΔn (mA)</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: selectedBoard.no_of_ways }, (_, i) => i + 1).map(position => {
                        const circuit = selectedBoard.circuits.find(c => c.position === position);
                        
                        if (!circuit) {
                          return (
                            <tr key={position}>
                              <td></td>
                              <td>{position}</td>
                              <td colSpan={14} className="empty-way">
                                <button 
                                  className="btn-add-circuit"
                                  onClick={() => addCircuit(position)}
                                >
                                  + Add Circuit
                                </button>
                              </td>
                              <td></td>
                            </tr>
                          );
                        }

                        return (
                          <tr key={circuit.id} className={selectedCircuits.has(circuit.id) ? 'selected' : ''}>
                            <td className="select-col">
                              <input
                                type="checkbox"
                                checked={selectedCircuits.has(circuit.id)}
                                onChange={() => toggleCircuitSelection(circuit.id)}
                              />
                            </td>
                            <td>{position}</td>
                            <td>
                              <input
                                type="text"
                                className="circuit-input"
                                value={circuit.circuit_number}
                                onChange={(e) => updateCircuit(circuit.id, { circuit_number: e.target.value })}
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="circuit-input"
                                value={circuit.designation}
                                onChange={(e) => updateCircuit(circuit.id, { designation: e.target.value })}
                              />
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.no_of_points}
                                onChange={(e) => updateCircuit(circuit.id, { no_of_points: e.target.value })}
                              >
                                <option value="-">-</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="C">C</option>
                                <option value="D">D</option>
                                <option value="E">E</option>
                                <option value="F">F</option>
                                <option value="G">G</option>
                                <option value="H">H</option>
                                <option value="O">O</option>
                                <option value="B/C">B/C</option>
                                <option value="B/D">B/D</option>
                                <option value="B/E">B/E</option>
                                <option value="B/F">B/F</option>
                                <option value="B/G">B/G</option>
                                <option value="C/D">C/D</option>
                                <option value="C/E">C/E</option>
                                <option value="C/F">C/F</option>
                                <option value="C/G">C/G</option>
                                <option value="A/H">A/H</option>
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.wiring_type}
                                onChange={(e) => updateCircuit(circuit.id, { wiring_type: e.target.value })}
                              >
                                <option value="-">-</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="C">C</option>
                                <option value="D">D</option>
                                <option value="E">E</option>
                                <option value="F">F</option>
                                <option value="G">G</option>
                                <option value="100">100</option>
                                <option value="101">101</option>
                                <option value="102">102</option>
                                <option value="103">103</option>
                                <option value="LIM">LIM</option>
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.live_conductor_mm2}
                                onChange={(e) => updateCircuit(circuit.id, { live_conductor_mm2: e.target.value })}
                              >
                                <option value="">-</option>
                                {['0.5', '0.75', '1', '1.5', '2.5', '4', '6', '10', '16', '25', '35', '50', '70', '95', '120', '150', '185', '240', '300'].map(size => (
                                  <option key={size} value={size}>{size}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.cpc_mm2}
                                onChange={(e) => updateCircuit(circuit.id, { cpc_mm2: e.target.value })}
                              >
                                <option value="">-</option>
                                {['0.5', '0.75', '1', '1.5', '2.5', '4', '6', '10', '16', '25', '35', '50', '70', '95', '120', '150', '185', '240', '300'].map(size => (
                                  <option key={size} value={size}>{size}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.length_m}
                                onChange={(e) => updateCircuit(circuit.id, { length_m: e.target.value })}
                              >
                                <option value="">-</option>
                                {['0.05', '0.2', '0.3', '0.4', '0.8', '1', '5', '-'].map(length => (
                                  <option key={length} value={length}>{length}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.bs_en}
                                onChange={(e) => {
                                  const newBsEn = e.target.value;
                                  updateCircuit(circuit.id, { 
                                    bs_en: newBsEn,
                                    max_zs: calculateMaxZs(newBsEn, circuit.rating_a) 
                                  });
                                }}
                              >
                                <option value="">-</option>
                                {britishStandards.circuits.map(std => (
                                  <option key={std} value={std}>{std}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.rating_a}
                                onChange={(e) => {
                                  const newRating = e.target.value;
                                  updateCircuit(circuit.id, { 
                                    rating_a: newRating,
                                    max_zs: calculateMaxZs(circuit.bs_en, newRating) 
                                  });
                                }}
                              >
                                <option value="">-</option>
                                {['0.5', '1', '2', '3', '4', '5', '6', '10', '13', '16', '20', '25', '32', '40', '50', '63', '80', '100', '125'].map(rating => (
                                  <option key={rating} value={rating}>{rating}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.short_circuit_capacity_ka}
                                onChange={(e) => updateCircuit(circuit.id, { short_circuit_capacity_ka: e.target.value })}
                              >
                                <option value="">-</option>
                                {Array.from({length: 100}, (_, i) => i + 1).map(ka => (
                                  <option key={ka} value={ka.toString()}>{ka}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.voltage_v}
                                onChange={(e) => updateCircuit(circuit.id, { voltage_v: e.target.value })}
                              >
                                <option value="">-</option>
                                {['110', '230', '240', '400', '415', '440', '500', '660', '690', '1000'].map(voltage => (
                                  <option key={voltage} value={voltage}>{voltage}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.01"
                                className="circuit-input max-zs"
                                value={circuit.max_zs || ''}
                                onChange={(e) => updateCircuit(circuit.id, { max_zs: parseFloat(e.target.value) })}
                                readOnly
                              />
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.rcd_type}
                                onChange={(e) => updateCircuit(circuit.id, { rcd_type: e.target.value })}
                              >
                                <option value="-">-</option>
                                <option value="AC">AC</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="F">F</option>
                              </select>
                            </td>
                            <td>
                              <select
                                className="circuit-select"
                                value={circuit.rcd_rating_ma}
                                onChange={(e) => updateCircuit(circuit.id, { rcd_rating_ma: e.target.value })}
                              >
                                <option value="-">-</option>
                                <option value="10">10</option>
                                <option value="30">30</option>
                                <option value="100">100</option>
                                <option value="300">300</option>
                                <option value="500">500</option>
                                <option value="1000">1000</option>
                                <option value="N/A">N/A</option>
                              </select>
                            </td>
                            <td>
                              <button
                                className="btn-remove-circuit"
                                onClick={() => setDeleteConfirm({
                                  type: 'circuit',
                                  id: circuit.id,
                                  name: circuit.designation || `Circuit ${circuit.circuit_number}`
                                })}
                                title="Remove Circuit"
                              >
                                ×
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {boards.length > 1 && (
                <div className="board-actions">
                  <button
                    className="btn-delete-board"
                    onClick={() => setDeleteConfirm({
                      type: 'board',
                      id: selectedBoard.id,
                      name: selectedBoard.db_name
                    })}
                  >
                    Delete Board
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <div className="modal-overlay" onClick={() => setShowTemplateSelector(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Select Circuit Template</h3>
              <button
                className="modal-close"
                onClick={() => setShowTemplateSelector(false)}
              >
                ×
              </button>
            </div>
            <div className="template-groups">
              <div className="template-group">
                <h4>Circuit States</h4>
                {enhancedCircuitTemplates.filter(t => t.category === 'state').map(template => (
                  <button
                    key={template.id}
                    className="template-button"
                    onClick={() => {
                      applyTemplateToSelected(template.id);
                      setShowTemplateSelector(false);
                    }}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
              <div className="template-group">
                <h4>Special Devices</h4>
                {enhancedCircuitTemplates.filter(t => t.category === 'device').map(template => (
                  <button
                    key={template.id}
                    className="template-button"
                    onClick={() => {
                      applyTemplateToSelected(template.id);
                      setShowTemplateSelector(false);
                    }}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
              <div className="template-group">
                <h4>Common Circuits</h4>
                {enhancedCircuitTemplates.filter(t => t.category === 'circuit').map(template => (
                  <button
                    key={template.id}
                    className="template-button"
                    onClick={() => {
                      applyTemplateToSelected(template.id);
                      setShowTemplateSelector(false);
                    }}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Add Circuits Modal */}
      <QuickAddCircuits
        isOpen={showQuickAdd}
        onClose={() => setShowQuickAdd(false)}
        onAddCircuit={handleQuickAddCircuit}
        onAddMultipleCircuits={handleQuickAddMultipleCircuits}
        nextCircuitNumber={getNextAvailablePosition()}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirm.type && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm({ type: null, id: '', name: '' })}>
          <div className="delete-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="delete-confirm-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3>Delete {deleteConfirm.type === 'board' ? 'Board' : 'Circuit'}?</h3>
            <p>
              Are you sure you want to delete <strong>"{deleteConfirm.name}"</strong>?
              {deleteConfirm.type === 'board' && (
                <span className="delete-warning"> This will also delete all circuits on this board.</span>
              )}
            </p>
            <p className="delete-notice">This action cannot be undone.</p>
            <div className="delete-confirm-actions">
              <button
                className="btn-cancel"
                onClick={() => setDeleteConfirm({ type: null, id: '', name: '' })}
              >
                Cancel
              </button>
              <button
                className="btn-delete-confirm"
                onClick={() => {
                  if (deleteConfirm.type === 'board') {
                    deleteBoard(deleteConfirm.id);
                  } else {
                    removeCircuit(deleteConfirm.id);
                  }
                  setDeleteConfirm({ type: null, id: '', name: '' });
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};