import React, { useState, useEffect } from 'react';
import {
  inspectionSections,
  getInspectionItems,
  getObservationById,
  suggestObservationCode
} from '../../data/inspectionDropdownData';
import { cssVar } from '../../styles/theme';

interface ObservationEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (observation: ObservationData) => void;
  observation?: ObservationData | null;
  observationIndex?: number;
}

export interface ObservationData {
  id: string;
  itemNo: string;
  inspectionSection?: string;
  inspectionItem?: string;
  observationDetails: string;
  location: string;
  dbCircuitReference: string;
  inspectionScheduleItemNo: string;
  code: string;
  remedialAction?: 'YES' | 'NO' | '';
}

export const ObservationEditModal: React.FC<ObservationEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  observation,
  observationIndex,
}) => {
  const [formData, setFormData] = useState<ObservationData>({
    id: '',
    itemNo: '',
    inspectionSection: '',
    inspectionItem: '',
    observationDetails: '',
    location: '',
    dbCircuitReference: '',
    inspectionScheduleItemNo: '',
    code: '',
    remedialAction: '',
  });

  const [inspectionItems, setInspectionItems] = useState<Array<{value: string, text: string}>>([]);
  const [suggestedCode, setSuggestedCode] = useState<string>('');

  useEffect(() => {
    if (observation) {
      setFormData(observation);
      if (observation.inspectionSection) {
        setInspectionItems(getInspectionItems(observation.inspectionSection));
      }
    } else {
      setFormData({
        id: Date.now().toString(),
        itemNo: (observationIndex !== undefined ? observationIndex + 1 : 1).toString(),
        inspectionSection: '',
        inspectionItem: '',
        observationDetails: '',
        location: '',
        dbCircuitReference: '',
        inspectionScheduleItemNo: '',
        code: '',
        remedialAction: '',
      });
    }
  }, [observation, observationIndex]);

  // Auto-suggest code based on observation text
  useEffect(() => {
    const suggested = suggestObservationCode(formData.observationDetails);
    setSuggestedCode(suggested || '');
  }, [formData.observationDetails]);

  // Auto-populate observation details when item is selected
  useEffect(() => {
    if (formData.inspectionItem) {
      const observationItem = getObservationById(formData.inspectionItem);
      if (observationItem) {
        setFormData(prev => ({
          ...prev,
          observationDetails: observationItem.description,
          code: observationItem.category
        }));
      }
    }
  }, [formData.inspectionItem]);

  const handleSectionChange = (value: string) => {
    setFormData({ ...formData, inspectionSection: value, inspectionItem: '' });
    if (value) {
      setInspectionItems(getInspectionItems(value));
    } else {
      setInspectionItems([]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        maxWidth: '900px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      }}>
        <div style={{
          backgroundColor: cssVar.sectionHeaderBg,
          color: cssVar.sectionHeaderText,
          padding: '20px',
          borderRadius: '8px 8px 0 0',
        }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>
            {observation ? 'Edit Observation' : 'Add New Observation'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
          {/* Inspection Section Dropdown */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Choose inspection section (optional)
            </label>
            <select
              value={formData.inspectionSection}
              onChange={(e) => handleSectionChange(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#000',
                backgroundColor: '#fff',
              }}
            >
              <option value=""> </option>
              {inspectionSections.map((section) => (
                <option key={section.value} value={section.value}>
                  {section.text}
                </option>
              ))}
            </select>
          </div>

          {/* Inspection Item Dropdown */}
          {inspectionItems.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Select an Option
              </label>
              <select
                value={formData.inspectionItem}
                onChange={(e) => setFormData({ ...formData, inspectionItem: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ced4da',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#000',
                  backgroundColor: '#fff',
                }}
              >
                <option value="">Select...</option>
                {inspectionItems.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.text}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Observation Details */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Observation details <span style={{ color: 'red' }}>*</span>
            </label>
            <textarea
              value={formData.observationDetails}
              onChange={(e) => setFormData({ ...formData, observationDetails: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                minHeight: '120px',
                resize: 'vertical',
                color: '#000',
                backgroundColor: '#fff',
              }}
              placeholder="Enter detailed observation..."
            />
          </div>

          {/* Location and DB/Circuit Reference */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Location <span style={{ color: 'red' }}>*</span>
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ced4da',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#000',
                  backgroundColor: '#fff',
                }}
                placeholder="e.g., Kitchen, Ground Floor"
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                DB / Circuit Reference
              </label>
              <input
                type="text"
                value={formData.dbCircuitReference}
                onChange={(e) => setFormData({ ...formData, dbCircuitReference: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ced4da',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#000',
                  backgroundColor: '#fff',
                }}
                placeholder="e.g., DB1-L3"
              />
            </div>
          </div>

          {/* Inspection Schedule Item */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Inspection schedule Item
            </label>
            <input
              type="text"
              value={formData.inspectionScheduleItemNo}
              onChange={(e) => setFormData({ ...formData, inspectionScheduleItemNo: e.target.value })}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#000',
                backgroundColor: '#fff',
              }}
              placeholder="e.g., 4.1"
            />
          </div>

          {/* Observation Code */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Observation Code <span style={{ color: 'red' }}>*</span>
            </label>
            {suggestedCode && (
              <div style={{
                backgroundColor: '#e3f2fd',
                padding: '10px',
                borderRadius: '4px',
                marginBottom: '10px',
                fontSize: '14px',
              }}>
                <strong>Suggested code for this observation:</strong> {suggestedCode}
              </div>
            )}
            <select
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#000',
                backgroundColor: '#fff',
              }}
            >
              <option value=""> </option>
              <option value="C1">C1 - Danger present, risk of injury, immediate remedial action required</option>
              <option value="C2">C2 - Potentially dangerous - urgent remedial action required</option>
              <option value="C3">C3 - Improvement recommended</option>
              <option value="FI">FI - Further investigation without delay</option>
              <option value="NOTE">NOTE - Note/informational</option>
              <option value="N/A">N/A - Not applicable</option>
              <option value="N/V">N/V - Not verified</option>
              <option value="X">X - Other</option>
              <option value="-">-</option>
            </select>
          </div>

          {/* Add Remedial Action */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Add remedial action
            </label>
            <select
              value={formData.remedialAction}
              onChange={(e) => setFormData({ ...formData, remedialAction: e.target.value as 'YES' | 'NO' | '' })}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#000',
                backgroundColor: '#fff',
              }}
            >
              <option value=""> </option>
              <option value="NO">NO</option>
              <option value="YES">YES</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>💾</span> {observation ? 'Update' : 'Add'} Observation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};