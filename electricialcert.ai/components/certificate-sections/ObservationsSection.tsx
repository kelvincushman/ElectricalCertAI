import React, { useState } from 'react';
import { EICRCertificate, EICRObservation } from '../../types/certificates';

interface ObservationsSectionProps {
  certificate: EICRCertificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const ObservationsSection: React.FC<ObservationsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [observations, setObservations] = useState<EICRObservation[]>(
    certificate.observations || []
  );

  const handleAddObservation = () => {
    const newObservation: EICRObservation = {
      id: Date.now().toString(),
      code: 'C2',
      description: '',
      location: '',
      recommendation: '',
    };
    const updated = [...observations, newObservation];
    setObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const handleUpdateObservation = (index: number, field: keyof EICRObservation, value: any) => {
    const updated = [...observations];
    updated[index] = { ...updated[index], [field]: value };
    setObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const handleRemoveObservation = (index: number) => {
    const updated = observations.filter((_, i) => i !== index);
    setObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const getCodeDescription = (code: string) => {
    switch (code) {
      case 'C1': return 'Danger present - Risk of injury - Immediate remedial action required';
      case 'C2': return 'Potentially dangerous - Urgent remedial action required';
      case 'C3': return 'Improvement recommended';
      case 'FI': return 'Further investigation required';
      default: return '';
    }
  };

  return (
    <div className="section-form">
      <h2>Observations & Recommendations</h2>
      
      <div className="form-group">
        <label>
          Overall Assessment <span className="required">*</span>
        </label>
        <select
          className={`form-input ${errors.overall_assessment ? 'error' : ''}`}
          value={certificate.overall_assessment || ''}
          onChange={(e) => onFieldUpdate({ overall_assessment: e.target.value as 'Satisfactory' | 'Unsatisfactory' })}
        >
          <option value="">Select assessment...</option>
          <option value="Satisfactory">Satisfactory</option>
          <option value="Unsatisfactory">Unsatisfactory</option>
        </select>
        {errors.overall_assessment && (
          <span className="form-error">{errors.overall_assessment}</span>
        )}
      </div>

      <div className="form-group">
        <label>Next Inspection Date</label>
        <input
          type="date"
          className="form-input"
          value={certificate.next_inspection_date || ''}
          onChange={(e) => onFieldUpdate({ next_inspection_date: e.target.value })}
        />
        <div className="form-hint">
          Recommended inspection intervals: Domestic - 10 years, Commercial - 5 years, 
          Industrial - 3 years
        </div>
      </div>

      <div className="observations-section">
        <div className="section-header">
          <h3>Observations</h3>
          <button
            type="button"
            className="add-observation-btn"
            onClick={handleAddObservation}
          >
            + Add Observation
          </button>
        </div>

        {observations.length === 0 ? (
          <div className="no-observations">
            <p>No observations recorded. Click "Add Observation" to add findings.</p>
          </div>
        ) : (
          observations.map((observation, index) => (
            <div key={observation.id} className="observation-item">
              <div className="observation-header">
                <h4>Observation {index + 1}</h4>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => handleRemoveObservation(index)}
                >
                  Remove
                </button>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: '0 0 120px' }}>
                  <label>Code <span className="required">*</span></label>
                  <select
                    className="form-input"
                    value={observation.code}
                    onChange={(e) => handleUpdateObservation(index, 'code', e.target.value)}
                  >
                    <option value="C1">C1</option>
                    <option value="C2">C2</option>
                    <option value="C3">C3</option>
                    <option value="FI">FI</option>
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Location <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    value={observation.location}
                    onChange={(e) => handleUpdateObservation(index, 'location', e.target.value)}
                    placeholder="e.g., Consumer unit, Kitchen, Bedroom 1"
                  />
                </div>
              </div>

              <div className="code-description">
                {getCodeDescription(observation.code)}
              </div>

              <div className="form-group">
                <label>Description <span className="required">*</span></label>
                <textarea
                  className="form-input"
                  value={observation.description}
                  onChange={(e) => handleUpdateObservation(index, 'description', e.target.value)}
                  placeholder="Describe the observation in detail..."
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label>Recommendation</label>
                <textarea
                  className="form-input"
                  value={observation.recommendation}
                  onChange={(e) => handleUpdateObservation(index, 'recommendation', e.target.value)}
                  placeholder="Recommended remedial action..."
                  rows={2}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <div className="form-info">
        <p>
          <strong>Classification Codes:</strong>
        </p>
        <ul>
          <li><strong>C1:</strong> Danger present - Immediate action required</li>
          <li><strong>C2:</strong> Potentially dangerous - Urgent action required</li>
          <li><strong>C3:</strong> Improvement recommended</li>
          <li><strong>FI:</strong> Further investigation required</li>
        </ul>
      </div>
    </div>
  );
};