import React, { useState } from 'react';
import { circuitTemplates, CircuitTemplate, applyCircuitTemplate } from '../data/circuitTemplates';
import './BoardsCircuitsManager.css';

interface Circuit {
  id: string;
  board_id: string;
  position: number;
  reference: string;
  description: string;
  rating: number;
  device_type: string;
  cable_size: string;
  live_conductor_cpc?: string;
  max_zs?: number;
  rcd_protected: boolean;
  test_results?: {
    r1_r2?: number;
    zs?: number;
    insulation_resistance?: number;
    polarity?: 'Correct' | 'Incorrect';
    rcd_time?: number;
  };
}

interface Board {
  id: string;
  name: string;
  location: string;
  ways: number;
  main_switch_rating: number;
  rcd_protection: 'None' | 'Split' | 'Full';
  circuits: Circuit[];
}

interface BoardsCircuitsManagerProps {
  boards: Board[];
  onBoardsUpdate: (boards: Board[]) => void;
  certificateType: string;
}

export const BoardsCircuitsManager: React.FC<BoardsCircuitsManagerProps> = ({
  boards,
  onBoardsUpdate,
  certificateType
}) => {
  const [selectedBoardId, setSelectedBoardId] = useState<string>(boards[0]?.id || '');
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);

  const selectedBoard = boards.find(b => b.id === selectedBoardId);

  const addBoard = () => {
    const newBoard: Board = {
      id: Date.now().toString(),
      name: `Board ${boards.length + 1}`,
      location: '',
      ways: 12,
      main_switch_rating: 100,
      rcd_protection: 'Split',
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

  const addCircuit = (boardId: string, position: number, template?: CircuitTemplate) => {
    const board = boards.find(b => b.id === boardId);
    if (!board) return;

    const newCircuit: Circuit = {
      id: Date.now().toString(),
      board_id: boardId,
      position,
      reference: template?.reference || `Circuit ${position}`,
      description: template?.description || '',
      rating: template?.rating || 0,
      device_type: template?.deviceType || '',
      cable_size: template?.cableSize || '',
      live_conductor_cpc: template?.defaults.live_conductor_cpc,
      max_zs: template?.defaults.max_zs,
      rcd_protected: template?.defaults.rcd_required || false,
      test_results: {}
    };

    const updatedCircuits = [...board.circuits.filter(c => c.position !== position), newCircuit];
    updateBoard(boardId, { circuits: updatedCircuits });
  };

  const updateCircuit = (boardId: string, circuitId: string, updates: Partial<Circuit>) => {
    const board = boards.find(b => b.id === boardId);
    if (!board) return;

    const updatedCircuits = board.circuits.map(circuit =>
      circuit.id === circuitId ? { ...circuit, ...updates } : circuit
    );
    updateBoard(boardId, { circuits: updatedCircuits });
  };

  const removeCircuit = (boardId: string, circuitId: string) => {
    const board = boards.find(b => b.id === boardId);
    if (!board) return;

    updateBoard(boardId, { 
      circuits: board.circuits.filter(c => c.id !== circuitId) 
    });
  };

  const applyTemplate = (template: CircuitTemplate) => {
    if (selectedBoard && selectedPosition !== null) {
      addCircuit(selectedBoard.id, selectedPosition, template);
      setShowTemplateSelector(false);
      setSelectedPosition(null);
    }
  };

  const groupedTemplates = circuitTemplates.reduce((acc, template) => {
    if (!acc[template.type]) {
      acc[template.type] = [];
    }
    acc[template.type].push(template);
    return acc;
  }, {} as Record<string, CircuitTemplate[]>);

  return (
    <div className="boards-circuits-manager">
      <div className="manager-header">
        <h2>Distribution Boards & Circuits</h2>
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
                {board.name}
              </button>
            ))}
          </div>

          {selectedBoard && (
            <div className="board-details">
              <div className="board-info">
                <div className="form-row">
                  <div className="form-group">
                    <label>Board Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={selectedBoard.name}
                      onChange={(e) => updateBoard(selectedBoard.id, { name: e.target.value })}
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
                  <div className="form-group">
                    <label>Ways</label>
                    <select
                      className="form-input"
                      value={selectedBoard.ways}
                      onChange={(e) => updateBoard(selectedBoard.id, { ways: parseInt(e.target.value) })}
                    >
                      {[6, 8, 10, 12, 16, 18, 24, 36].map(ways => (
                        <option key={ways} value={ways}>{ways} Way</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Main Switch</label>
                    <select
                      className="form-input"
                      value={selectedBoard.main_switch_rating}
                      onChange={(e) => updateBoard(selectedBoard.id, { main_switch_rating: parseInt(e.target.value) })}
                    >
                      {[63, 80, 100, 125].map(rating => (
                        <option key={rating} value={rating}>{rating}A</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>RCD Protection</label>
                    <select
                      className="form-input"
                      value={selectedBoard.rcd_protection}
                      onChange={(e) => updateBoard(selectedBoard.id, { rcd_protection: e.target.value as any })}
                    >
                      <option value="None">None</option>
                      <option value="Split">Split Load</option>
                      <option value="Full">Full RCD</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="circuits-grid">
                <h3>Circuits</h3>
                <div className="circuit-ways">
                  {Array.from({ length: selectedBoard.ways }, (_, i) => i + 1).map(position => {
                    const circuit = selectedBoard.circuits.find(c => c.position === position);
                    return (
                      <div key={position} className="circuit-way">
                        <div className="way-number">{position}</div>
                        {circuit ? (
                          <div className="circuit-info">
                            <div className="circuit-header">
                              <span className="circuit-ref">{circuit.reference}</span>
                              <span className="circuit-rating">{circuit.rating}A</span>
                            </div>
                            <div className="circuit-desc">{circuit.description}</div>
                            <div className="circuit-actions">
                              <button
                                className="btn-edit"
                                onClick={() => {
                                  // Open circuit editor
                                }}
                              >
                                Edit
                              </button>
                              <button
                                className="btn-remove"
                                onClick={() => removeCircuit(selectedBoard.id, circuit.id)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            className="btn-add-circuit"
                            onClick={() => {
                              setSelectedPosition(position);
                              setShowTemplateSelector(true);
                            }}
                          >
                            + Add Circuit
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {boards.length > 1 && (
                <div className="board-actions">
                  <button
                    className="btn-delete-board"
                    onClick={() => deleteBoard(selectedBoard.id)}
                  >
                    Delete Board
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {showTemplateSelector && (
        <div className="template-selector-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Select Circuit Template</h3>
              <button
                className="modal-close"
                onClick={() => {
                  setShowTemplateSelector(false);
                  setSelectedPosition(null);
                }}
              >
                ×
              </button>
            </div>
            <div className="template-groups">
              {Object.entries(groupedTemplates).map(([type, templates]) => (
                <div key={type} className="template-group">
                  <h4>{type}</h4>
                  <div className="template-list">
                    {templates.map(template => (
                      <button
                        key={template.id}
                        className="template-item"
                        onClick={() => applyTemplate(template)}
                      >
                        <div className="template-name">{template.name}</div>
                        <div className="template-desc">{template.description}</div>
                        <div className="template-specs">
                          {template.rating > 0 && `${template.rating}A`}
                          {template.cableSize && ` • ${template.cableSize}mm²`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button
                className="btn-custom"
                onClick={() => {
                  if (selectedBoard && selectedPosition !== null) {
                    addCircuit(selectedBoard.id, selectedPosition);
                    setShowTemplateSelector(false);
                    setSelectedPosition(null);
                  }
                }}
              >
                Add Custom Circuit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};