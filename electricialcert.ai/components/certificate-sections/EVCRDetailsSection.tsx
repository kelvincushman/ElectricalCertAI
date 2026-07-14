import React, { useState } from 'react';
import { EVCRCertificate } from '../../types/certificates';

interface EVCRDetailsSectionProps {
  certificate: EVCRCertificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

interface VisualObservation {
  id: string;
  location: string;
  observation: string;
  severity: 'Advisory' | 'Requires Improvement' | 'Potentially Dangerous' | 'Dangerous';
  photo_reference?: string;
}

export const EVCRDetailsSection: React.FC<EVCRDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [newObservation, setNewObservation] = useState<Partial<VisualObservation>>({
    location: '',
    observation: '',
    severity: 'Advisory',
  });

  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  const handleAreasInspectedChange = (area: string, checked: boolean) => {
    const areas = certificate.areas_inspected || [];
    if (checked) {
      onFieldUpdate({ areas_inspected: [...areas, area] });
    } else {
      onFieldUpdate({ areas_inspected: areas.filter(a => a !== area) });
    }
  };

  const addObservation = () => {
    if (newObservation.location && newObservation.observation) {
      const observation: VisualObservation = {
        id: Date.now().toString(),
        location: newObservation.location,
        observation: newObservation.observation,
        severity: newObservation.severity || 'Advisory',
      };
      
      onFieldUpdate({
        visual_observations: [...(certificate.visual_observations || []), observation]
      });
      
      setNewObservation({
        location: '',
        observation: '',
        severity: 'Advisory',
      });
    }
  };

  const removeObservation = (id: string) => {
    onFieldUpdate({
      visual_observations: certificate.visual_observations?.filter(o => o.id !== id) || []
    });
  };

  const commonAreas = [
    'Consumer Unit',
    'Main Switch',
    'Meter Tails',
    'Earthing Arrangements',
    'Bonding',
    'Kitchen',
    'Living Areas',
    'Bedrooms',
    'Bathroom',
    'External',
    'Garage',
    'Loft Space'
  ];

  return (
    <div className="section-form">
      <h2>Visual Condition Report Details</h2>
      
      <div className="alert-box info">
        <p>⚡ This is a VISUAL INSPECTION ONLY - No testing is performed</p>
      </div>

      <div className="form-group">
        <label>Areas Inspected <span className="required">*</span></label>
        <div className="checkbox-grid">
          {commonAreas.map(area => (
            <label key={area} className="checkbox-label">
              <input
                type="checkbox"
                checked={certificate.areas_inspected?.includes(area) || false}
                onChange={(e) => handleAreasInspectedChange(area, e.target.checked)}
              />
              <span>{area}</span>
            </label>
          ))}
        </div>
        {errors.areas_inspected && (
          <span className="form-error">{errors.areas_inspected}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Limitations <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.limitations ? 'error' : ''}`}
          value={certificate.limitations || ''}
          onChange={(e) => handleChange('limitations', e.target.value)}
          placeholder="Describe any limitations to the visual inspection (e.g., areas not accessible, furniture preventing inspection)"
          rows={3}
        />
        {errors.limitations && (
          <span className="form-error">{errors.limitations}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Overall Condition <span className="required">*</span>
        </label>
        <select
          className={`form-input ${errors.overall_condition ? 'error' : ''}`}
          value={certificate.overall_condition || ''}
          onChange={(e) => handleChange('overall_condition', e.target.value)}
        >
          <option value="">Select overall condition...</option>
          <option value="Good">Good - No significant defects observed</option>
          <option value="Fair">Fair - Some improvement recommended</option>
          <option value="Poor">Poor - Significant improvements required</option>
          <option value="Dangerous">Dangerous - Immediate action required</option>
        </select>
        {errors.overall_condition && (
          <span className="form-error">{errors.overall_condition}</span>
        )}
      </div>

      <h3>Visual Observations</h3>
      
      <div className="observations-list">
        {certificate.visual_observations?.map((obs) => (
          <div key={obs.id} className={`observation-item severity-${obs.severity.toLowerCase().replace(' ', '-')}`}>
            <div className="observation-header">
              <strong>{obs.location}</strong>
              <span className={`severity-badge ${obs.severity.toLowerCase().replace(' ', '-')}`}>
                {obs.severity}
              </span>
            </div>
            <p>{obs.observation}</p>
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeObservation(obs.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="add-observation-form">
        <h4>Add New Observation</h4>
        <div className="form-row">
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              className="form-input"
              value={newObservation.location || ''}
              onChange={(e) => setNewObservation({ ...newObservation, location: e.target.value })}
              placeholder="e.g., Kitchen socket outlets"
            />
          </div>
          <div className="form-group">
            <label>Severity</label>
            <select
              className="form-input"
              value={newObservation.severity || 'Advisory'}
              onChange={(e) => setNewObservation({ ...newObservation, severity: e.target.value as any })}
            >
              <option value="Advisory">Advisory</option>
              <option value="Requires Improvement">Requires Improvement</option>
              <option value="Potentially Dangerous">Potentially Dangerous</option>
              <option value="Dangerous">Dangerous</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Observation</label>
          <textarea
            className="form-input"
            value={newObservation.observation || ''}
            onChange={(e) => setNewObservation({ ...newObservation, observation: e.target.value })}
            placeholder="Describe what was observed"
            rows={2}
          />
        </div>
        <button
          type="button"
          className="btn-add"
          onClick={addObservation}
          disabled={!newObservation.location || !newObservation.observation}
        >
          Add Observation
        </button>
      </div>

      <h3>Recommendations</h3>

      <div className="form-group">
        <label>
          Further Investigation Required? <span className="required">*</span>
        </label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="further_investigation"
              checked={certificate.further_investigation_required === true}
              onChange={() => handleChange('further_investigation_required', true)}
            />
            <span>Yes</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="further_investigation"
              checked={certificate.further_investigation_required === false}
              onChange={() => handleChange('further_investigation_required', false)}
            />
            <span>No</span>
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>
          Full Inspection (EICR) Recommended? <span className="required">*</span>
        </label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="full_inspection"
              checked={certificate.full_inspection_recommended === true}
              onChange={() => handleChange('full_inspection_recommended', true)}
            />
            <span>Yes</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="full_inspection"
              checked={certificate.full_inspection_recommended === false}
              onChange={() => handleChange('full_inspection_recommended', false)}
            />
            <span>No</span>
          </label>
        </div>
      </div>

      <style>{`
        .alert-box {
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 24px;
        }

        .alert-box.info {
          background: #e3f2fd;
          border: 2px solid #2196f3;
          color: #1976d2;
        }

        .checkbox-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
          margin-top: 8px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .checkbox-label input[type="checkbox"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }

        .observations-list {
          margin-bottom: 24px;
        }

        .observation-item {
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 12px;
        }

        .observation-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .severity-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .severity-badge.advisory {
          background: #e3f2fd;
          color: #1976d2;
        }

        .severity-badge.requires-improvement {
          background: #fff3e0;
          color: #f57c00;
        }

        .severity-badge.potentially-dangerous {
          background: #ffeaa7;
          color: #d63031;
        }

        .severity-badge.dangerous {
          background: #ffebee;
          color: #c62828;
        }

        .remove-btn {
          background: #ff5252;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          margin-top: 8px;
        }

        .remove-btn:hover {
          background: #f44336;
        }

        .add-observation-form {
          background: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
          margin-top: 24px;
        }

        .add-observation-form h4 {
          margin: 0 0 16px 0;
          font-size: 18px;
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