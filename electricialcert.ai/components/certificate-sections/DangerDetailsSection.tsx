import React from 'react';
import { EDNCertificate } from '../../types/certificates';

interface DangerDetailsSectionProps {
  certificate: EDNCertificate;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

export const DangerDetailsSection: React.FC<DangerDetailsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const handleChange = (field: string, value: any) => {
    onFieldUpdate({ [field]: value });
  };

  return (
    <div className="section-form">
      <h2>Danger Details</h2>
      
      <div className="alert-box danger">
        <h3>⚠️ ELECTRICAL DANGER NOTICE</h3>
        <p>This section documents immediate electrical dangers that require urgent attention.</p>
      </div>

      <div className="form-group">
        <label>
          Risk Level <span className="required">*</span>
        </label>
        <select
          className={`form-input ${errors.risk_level ? 'error' : ''}`}
          value={certificate.risk_level || ''}
          onChange={(e) => handleChange('risk_level', e.target.value)}
        >
          <option value="">Select risk level...</option>
          <option value="Immediate">Immediate Danger - Supply must be isolated</option>
          <option value="Urgent">Urgent - Requires immediate action</option>
          <option value="Advisory">Advisory - Should be addressed soon</option>
        </select>
        {errors.risk_level && (
          <span className="form-error">{errors.risk_level}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Danger Present <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.danger_present ? 'error' : ''}`}
          value={certificate.danger_present || ''}
          onChange={(e) => handleChange('danger_present', e.target.value)}
          placeholder="Describe the electrical danger present (e.g., Exposed live conductors, damaged consumer unit, etc.)"
          rows={4}
        />
        {errors.danger_present && (
          <span className="form-error">{errors.danger_present}</span>
        )}
        <div className="form-hint">
          Be specific about the nature of the danger and any immediate risks to persons or property.
        </div>
      </div>

      <div className="form-group">
        <label>
          Location of Danger <span className="required">*</span>
        </label>
        <input
          type="text"
          className={`form-input ${errors.danger_location ? 'error' : ''}`}
          value={certificate.danger_location || ''}
          onChange={(e) => handleChange('danger_location', e.target.value)}
          placeholder="e.g., Consumer unit under stairs, Kitchen socket outlet, etc."
        />
        {errors.danger_location && (
          <span className="form-error">{errors.danger_location}</span>
        )}
      </div>

      <h3>Actions Required</h3>

      <div className="form-group">
        <label>
          Immediate Action Taken <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.immediate_action ? 'error' : ''}`}
          value={certificate.immediate_action || ''}
          onChange={(e) => handleChange('immediate_action', e.target.value)}
          placeholder="Describe immediate actions taken to make safe (e.g., Circuit isolated and locked off)"
          rows={3}
        />
        {errors.immediate_action && (
          <span className="form-error">{errors.immediate_action}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Remedial Action Required <span className="required">*</span>
        </label>
        <textarea
          className={`form-input ${errors.remedial_action_required ? 'error' : ''}`}
          value={certificate.remedial_action_required || ''}
          onChange={(e) => handleChange('remedial_action_required', e.target.value)}
          placeholder="Describe the remedial work required to rectify the danger"
          rows={3}
        />
        {errors.remedial_action_required && (
          <span className="form-error">{errors.remedial_action_required}</span>
        )}
      </div>

      <h3>Isolation Details</h3>

      <div className="form-group">
        <label>
          Supply Isolated? <span className="required">*</span>
        </label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="supply_isolated"
              value="true"
              checked={certificate.supply_isolated === true}
              onChange={() => handleChange('supply_isolated', true)}
            />
            <span>Yes - Supply has been isolated</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="supply_isolated"
              value="false"
              checked={certificate.supply_isolated === false}
              onChange={() => handleChange('supply_isolated', false)}
            />
            <span>No - Supply could not be isolated</span>
          </label>
        </div>
      </div>

      {certificate.supply_isolated && (
        <>
          <div className="form-group">
            <label>Isolation Location</label>
            <input
              type="text"
              className="form-input"
              value={certificate.isolation_location || ''}
              onChange={(e) => handleChange('isolation_location', e.target.value)}
              placeholder="e.g., Main switch at consumer unit"
            />
          </div>

          <div className="form-group">
            <label>Isolation Method</label>
            <input
              type="text"
              className="form-input"
              value={certificate.isolation_method || ''}
              onChange={(e) => handleChange('isolation_method', e.target.value)}
              placeholder="e.g., MCB locked off with padlock"
            />
          </div>
        </>
      )}

      <h3>Warning Notice</h3>

      <div className="form-group">
        <label>
          Warning Notice Location <span className="required">*</span>
        </label>
        <input
          type="text"
          className={`form-input ${errors.warning_notice_location ? 'error' : ''}`}
          value={certificate.warning_notice_location || ''}
          onChange={(e) => handleChange('warning_notice_location', e.target.value)}
          placeholder="Where was the danger notice posted? (e.g., On consumer unit)"
        />
        {errors.warning_notice_location && (
          <span className="form-error">{errors.warning_notice_location}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Responsible Person Informed <span className="required">*</span>
        </label>
        <input
          type="text"
          className={`form-input ${errors.responsible_person_informed ? 'error' : ''}`}
          value={certificate.responsible_person_informed || ''}
          onChange={(e) => handleChange('responsible_person_informed', e.target.value)}
          placeholder="Name and role of person informed (e.g., Mr. Smith - Property Owner)"
        />
        {errors.responsible_person_informed && (
          <span className="form-error">{errors.responsible_person_informed}</span>
        )}
      </div>

      <div className="form-group">
        <label>
          Date Informed <span className="required">*</span>
        </label>
        <input
          type="date"
          className={`form-input ${errors.date_informed ? 'error' : ''}`}
          value={certificate.date_informed || ''}
          onChange={(e) => handleChange('date_informed', e.target.value)}
        />
        {errors.date_informed && (
          <span className="form-error">{errors.date_informed}</span>
        )}
      </div>

      <style>{`
        .alert-box {
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 24px;
        }

        .alert-box.danger {
          background: #fee;
          border: 2px solid #ff3b30;
          color: #c41e3a;
        }

        .alert-box h3 {
          margin: 0 0 8px 0;
          font-size: 18px;
          font-weight: 600;
        }

        .alert-box p {
          margin: 0;
          font-size: 14px;
        }

        .radio-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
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

        .radio-label span {
          font-size: 16px;
        }
      `}</style>
    </div>
  );
};