import React, { useState } from 'react';
import { MW3Certificate } from '../../types/certificates';

interface MW3DetailsSectionProps {
  certificate: MW3Certificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

interface WorkItem {
  id: string;
  description: string;
  location: string;
  circuit_reference: string;
  test_results: {
    earth_fault_loop_impedance: number;
    insulation_resistance: number;
    polarity: 'Correct' | 'Incorrect';
    rcd_test?: number;
  };
}

export const MW3DetailsSection: React.FC<MW3DetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [newWorkItem, setNewWorkItem] = useState<Partial<WorkItem>>({
    description: '',
    location: '',
    circuit_reference: '',
    test_results: {
      earth_fault_loop_impedance: 0,
      insulation_resistance: 0,
      polarity: 'Correct',
    }
  });

  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const addWorkItem = () => {
    if (newWorkItem.description && newWorkItem.location && newWorkItem.circuit_reference) {
      const workItem: WorkItem = {
        id: Date.now().toString(),
        description: newWorkItem.description,
        location: newWorkItem.location,
        circuit_reference: newWorkItem.circuit_reference,
        test_results: {
          earth_fault_loop_impedance: newWorkItem.test_results?.earth_fault_loop_impedance || 0,
          insulation_resistance: newWorkItem.test_results?.insulation_resistance || 0,
          polarity: newWorkItem.test_results?.polarity || 'Correct',
          rcd_test: newWorkItem.test_results?.rcd_test,
        }
      };
      
      onFieldUpdate({
        work_items: [...(certificate.work_items || []), workItem]
      });
      
      // Reset form
      setNewWorkItem({
        description: '',
        location: '',
        circuit_reference: '',
        test_results: {
          earth_fault_loop_impedance: 0,
          insulation_resistance: 0,
          polarity: 'Correct',
        }
      });
    }
  };

  const removeWorkItem = (id: string) => {
    onFieldUpdate({
      work_items: certificate.work_items?.filter(item => item.id !== id) || []
    });
  };

  const updateWorkItem = (id: string, field: string, value: any) => {
    const updatedItems = certificate.work_items?.map(item => {
      if (item.id === id) {
        if (field.startsWith('test_results.')) {
          const testField = field.split('.')[1];
          return {
            ...item,
            test_results: {
              ...item.test_results,
              [testField]: value
            }
          };
        }
        return { ...item, [field]: value };
      }
      return item;
    }) || [];
    
    onFieldUpdate({ work_items: updatedItems });
  };

  const maxItems = 3;
  const itemCount = certificate.work_items?.length || 0;

  return (
    <div className="section-form">
      <h2>Minor Works Details (Multi-item)</h2>
      
      <div className="form-info">
        <p>This certificate allows up to {maxItems} minor works items. Current items: {itemCount}/{maxItems}</p>
      </div>

      <div className="form-group">
        <label>
          Existing Installation Satisfactory? <span className="required">*</span>
        </label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="existing_satisfactory"
              checked={certificate.existing_installation_satisfactory === true}
              onChange={() => handleChange('existing_installation_satisfactory', true)}
            />
            <span>Yes</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="existing_satisfactory"
              checked={certificate.existing_installation_satisfactory === false}
              onChange={() => handleChange('existing_installation_satisfactory', false)}
            />
            <span>No</span>
          </label>
        </div>
        {errors.existing_installation_satisfactory && (
          <span className="form-error">{errors.existing_installation_satisfactory}</span>
        )}
      </div>

      {certificate.existing_installation_satisfactory === false && (
        <div className="form-group">
          <label>Comments on Existing Installation</label>
          <textarea
            className="form-input"
            value={certificate.comments || ''}
            onChange={(e) => handleChange('comments', e.target.value)}
            placeholder="Describe any issues with the existing installation"
            rows={3}
          />
        </div>
      )}

      <h3>Work Items</h3>
      
      <div className="work-items-list">
        {certificate.work_items?.map((item, index) => (
          <div key={item.id} className="work-item-card">
            <div className="work-item-header">
              <h4>Item {index + 1}</h4>
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeWorkItem(item.id)}
              >
                Remove
              </button>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={item.description}
                  onChange={(e) => updateWorkItem(item.id, 'description', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  className="form-input"
                  value={item.location}
                  onChange={(e) => updateWorkItem(item.id, 'location', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Circuit Ref</label>
                <input
                  type="text"
                  className="form-input"
                  value={item.circuit_reference}
                  onChange={(e) => updateWorkItem(item.id, 'circuit_reference', e.target.value)}
                />
              </div>
            </div>
            
            <h5>Test Results</h5>
            <div className="form-row">
              <div className="form-group">
                <label>Zs (Ω)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={item.test_results.earth_fault_loop_impedance}
                  onChange={(e) => updateWorkItem(item.id, 'test_results.earth_fault_loop_impedance', parseFloat(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label>Insulation (MΩ)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={item.test_results.insulation_resistance}
                  onChange={(e) => updateWorkItem(item.id, 'test_results.insulation_resistance', parseFloat(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label>Polarity</label>
                <select
                  className="form-input"
                  value={item.test_results.polarity}
                  onChange={(e) => updateWorkItem(item.id, 'test_results.polarity', e.target.value)}
                >
                  <option value="Correct">Correct</option>
                  <option value="Incorrect">Incorrect</option>
                </select>
              </div>
              <div className="form-group">
                <label>RCD (ms)</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-input"
                  value={item.test_results.rcd_test || ''}
                  onChange={(e) => updateWorkItem(item.id, 'test_results.rcd_test', e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="N/A"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {itemCount < maxItems && (
        <div className="add-work-item-form">
          <h4>Add New Work Item</h4>
          
          <div className="form-row">
            <div className="form-group">
              <label>Description <span className="required">*</span></label>
              <input
                type="text"
                className="form-input"
                value={newWorkItem.description || ''}
                onChange={(e) => setNewWorkItem({ ...newWorkItem, description: e.target.value })}
                placeholder="e.g., Replace socket outlet"
              />
            </div>
            <div className="form-group">
              <label>Location <span className="required">*</span></label>
              <input
                type="text"
                className="form-input"
                value={newWorkItem.location || ''}
                onChange={(e) => setNewWorkItem({ ...newWorkItem, location: e.target.value })}
                placeholder="e.g., Kitchen"
              />
            </div>
            <div className="form-group">
              <label>Circuit Reference <span className="required">*</span></label>
              <input
                type="text"
                className="form-input"
                value={newWorkItem.circuit_reference || ''}
                onChange={(e) => setNewWorkItem({ ...newWorkItem, circuit_reference: e.target.value })}
                placeholder="e.g., B2"
              />
            </div>
          </div>
          
          <h5>Test Results</h5>
          <div className="form-row">
            <div className="form-group">
              <label>Zs (Ω)</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                value={newWorkItem.test_results?.earth_fault_loop_impedance || ''}
                onChange={(e) => setNewWorkItem({
                  ...newWorkItem,
                  test_results: {
                    ...newWorkItem.test_results!,
                    earth_fault_loop_impedance: parseFloat(e.target.value)
                  }
                })}
                placeholder="0.00"
              />
            </div>
            <div className="form-group">
              <label>Insulation (MΩ)</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                value={newWorkItem.test_results?.insulation_resistance || ''}
                onChange={(e) => setNewWorkItem({
                  ...newWorkItem,
                  test_results: {
                    ...newWorkItem.test_results!,
                    insulation_resistance: parseFloat(e.target.value)
                  }
                })}
                placeholder="0.00"
              />
            </div>
            <div className="form-group">
              <label>Polarity</label>
              <select
                className="form-input"
                value={newWorkItem.test_results?.polarity || 'Correct'}
                onChange={(e) => setNewWorkItem({
                  ...newWorkItem,
                  test_results: {
                    ...newWorkItem.test_results!,
                    polarity: e.target.value as 'Correct' | 'Incorrect'
                  }
                })}
              >
                <option value="Correct">Correct</option>
                <option value="Incorrect">Incorrect</option>
              </select>
            </div>
            <div className="form-group">
              <label>RCD (ms)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={newWorkItem.test_results?.rcd_test || ''}
                onChange={(e) => setNewWorkItem({
                  ...newWorkItem,
                  test_results: {
                    ...newWorkItem.test_results!,
                    rcd_test: e.target.value ? parseFloat(e.target.value) : undefined
                  }
                })}
                placeholder="N/A"
              />
            </div>
          </div>
          
          <button
            type="button"
            className="btn-add"
            onClick={addWorkItem}
            disabled={!newWorkItem.description || !newWorkItem.location || !newWorkItem.circuit_reference}
          >
            Add Work Item
          </button>
        </div>
      )}

      <style>{`
        .work-items-list {
          margin-bottom: 24px;
        }

        .work-item-card {
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 16px;
          background: #fafafa;
        }

        .work-item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .work-item-header h4 {
          margin: 0;
          font-size: 18px;
          color: #333;
        }

        .work-item-card h5 {
          margin: 16px 0 12px 0;
          font-size: 16px;
          color: #666;
        }

        .remove-btn {
          background: #ff5252;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }

        .remove-btn:hover {
          background: #f44336;
        }

        .add-work-item-form {
          background: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
          margin-top: 24px;
        }

        .add-work-item-form h4 {
          margin: 0 0 16px 0;
          font-size: 18px;
        }

        .add-work-item-form h5 {
          margin: 16px 0 12px 0;
          font-size: 16px;
          color: #666;
        }

        .btn-add {
          background: #4caf50;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          margin-top: 12px;
        }

        .btn-add:hover:not(:disabled) {
          background: #45a049;
        }

        .btn-add:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }

        .radio-group {
          display: flex;
          gap: 24px;
        }

        .radio-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .radio-label input[type="radio"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};