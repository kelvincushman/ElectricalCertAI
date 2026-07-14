import React, { useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { ObservationEditModal, ObservationData } from './ObservationEditModal';
import { ObservationCamera } from '../ObservationCamera';
import { formStyles } from '../../styles/certificateFormStyles';
import { cssVar, emeraldTheme } from '../../styles/theme';

interface EICRObservationsElectraformProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

interface ObservationCode {
  code: string;
  label: string;
  color: string;
  description: string;
  count: number;
}

interface ObservationRow extends ObservationData {
  observationsAndRecommendations: string;
  remedialActionCode: string;
}

export const EICRObservationsElectraform: React.FC<EICRObservationsElectraformProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [observations, setObservations] = useState<ObservationRow[]>(
    certificate.observations || []
  );
  const [noRemedialActionRequired, setNoRemedialActionRequired] = useState(false);
  const [observationsMade, setObservationsMade] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingObservation, setEditingObservation] = useState<ObservationRow | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | undefined>(undefined);
  const [cameraOpen, setCameraOpen] = useState(false);

  // Define observation codes with actual color values (not CSS variable strings)
  // Using emeraldTheme for inline styles since cssVar strings don't resolve in React inline styles
  const observationCodes: ObservationCode[] = [
    { code: 'C1', label: 'C1', color: emeraldTheme.codeC1, description: 'Danger present, risk of injury, immediate remedial action required', count: 0 },
    { code: 'C2', label: 'C2', color: emeraldTheme.codeC2, description: 'Potentially dangerous - urgent remedial action required', count: 0 },
    { code: 'C3', label: 'C3', color: emeraldTheme.codeC3, description: 'Improvement recommended', count: 0 },
    { code: 'FI', label: 'FI', color: emeraldTheme.codeFI, description: 'Further investigation required without delay', count: 0 },
    { code: 'N/A', label: 'N/A', color: emeraldTheme.success, description: 'Not applicable', count: 0 },
    { code: 'N/V', label: 'N/V', color: emeraldTheme.info, description: 'Not verified', count: 0 },
    { code: 'X', label: 'X', color: emeraldTheme.textPrimary, description: 'Other (specify)', count: 0 },
  ];

  // Count observations by code
  const getCodeCounts = () => {
    const counts = { ...observationCodes };
    observations.forEach(obs => {
      const code = counts.find(c => c.code === obs.code);
      if (code) code.count++;
    });
    return counts;
  };

  const addObservation = () => {
    setEditingObservation(null);
    setEditingIndex(observations.length);
    setModalOpen(true);
  };

  const editObservation = (index: number) => {
    setEditingObservation(observations[index]);
    setEditingIndex(index);
    setModalOpen(true);
  };

  const handleSaveObservation = (observationData: ObservationData) => {
    const observation: ObservationRow = {
      ...observationData,
      observationsAndRecommendations: observationData.observationDetails,
      remedialActionCode: observationData.remedialAction || '',
    };

    let updated: ObservationRow[];
    if (editingObservation && editingIndex !== undefined && editingIndex < observations.length) {
      // Update existing
      updated = observations.map((obs, i) => i === editingIndex ? observation : obs);
    } else {
      // Add new
      updated = [...observations, observation];
    }
    
    setObservations(updated);
    onFieldUpdate({ observations: updated });
    setModalOpen(false);
    setEditingObservation(null);
    setEditingIndex(undefined);
  };

  const updateObservation = (index: number, field: keyof ObservationRow, value: string) => {
    const updated = observations.map((obs, i) =>
      i === index ? { ...obs, [field]: value } : obs
    );
    setObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const removeObservation = (index: number) => {
    const updated = observations.filter((_, i) => i !== index);
    setObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const exportObservations = () => {
    // Export functionality
    console.log('Exporting observations...');
  };

  const orderObservations = () => {
    // Order functionality
    console.log('Ordering observations...');
  };

  const handleObservationCaptured = (observation: any, imageData: string) => {
    const newObservation: ObservationRow = {
      itemNo: (observations.length + 1).toString(),
      dbCircuitReference: 'DB1', // Default, can be updated
      location: observation.location || '',
      observationDetails: observation.description || '',
      observationsAndRecommendations: observation.description || '',
      code: observation.code || 'FI',
      remedialAction: observation.remedialAction || 'YES',
      remedialActionCode: observation.remedialAction || 'YES',
      imageData: imageData
    };

    const updated = [...observations, newObservation];
    setObservations(updated);
    onFieldUpdate({ observations: updated });
    setCameraOpen(false);
  };

  return (
    <div style={formStyles.container}>
      <div style={formStyles.sectionHeader}>
        <h3 style={formStyles.sectionHeaderTitle}>OBSERVATIONS AND RECOMMENDATIONS</h3>
      </div>

      <div style={formStyles.sectionBox}>
        <p style={{ margin: 0, fontSize: '12px' }}>
          One of the following codes, as appropriate, has been allocated to each of the observations made below to indicate to the person(s) responsible for the installation the degree of urgency for remedial action.
        </p>
      </div>

      <div className="observation-codes-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(7, 1fr)', 
        gap: '10px', 
        padding: '10px',
        marginBottom: '20px'
      }}>
        {observationCodes.map((code) => (
          <div key={code.code} style={{ textAlign: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              backgroundColor: code.color,
              color: code.code === 'FI' ? '#000' : '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 5px',
              fontWeight: 'bold',
              fontSize: '16px',
              position: 'relative'
            }}>
              {code.label}
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                backgroundColor: '#fff',
                color: '#000',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                border: '1px solid #ccc'
              }}>
                {code.count}
              </span>
            </div>
            <div style={{ fontSize: '11px', color: '#1a1a1a' }}>{code.description}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: '10px', marginBottom: '10px' }}>
        <label style={{ marginRight: '20px' }}>
          <input
            type="radio"
            checked={noRemedialActionRequired}
            onChange={() => {
              setNoRemedialActionRequired(true);
              setObservationsMade(false);
            }}
          />
          <span style={{ marginLeft: '5px' }}>No remedial action is required</span>
        </label>
        <span style={{ marginLeft: '20px', marginRight: '20px' }}>OR</span>
        <label>
          <input
            type="radio"
            checked={observationsMade}
            onChange={() => {
              setObservationsMade(true);
              setNoRemedialActionRequired(false);
            }}
          />
          <span style={{ marginLeft: '5px' }}>The following observations and recommendations have been made</span>
        </label>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <button
          type="button"
          onClick={exportObservations}
          style={formStyles.buttonPrimary}
        >
          Export
        </button>
        <button
          type="button"
          onClick={orderObservations}
          style={formStyles.buttonPrimary}
        >
          Order
        </button>
        <button
          type="button"
          onClick={() => setCameraOpen(true)}
          style={formStyles.buttonPrimary}
        >
          Fill with AI
        </button>
      </div>

      {observationsMade && (
        <div style={formStyles.sectionBox}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
            <thead>
              <tr style={{ backgroundColor: cssVar.bgSecondary }}>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '60px' }}>
                  <button
                    type="button"
                    onClick={addObservation}
                    style={{
                      backgroundColor: cssVar.success,
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '5px 10px',
                      cursor: 'pointer',
                      fontSize: '20px'
                    }}
                  >
                    +
                  </button>
                </th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '80px' }}>Item no</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '120px' }}>Inspection schedule item no</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}` }}>Observations and recommendations</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '150px' }}>Location</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '120px' }}>DB / Circuit reference</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '120px' }}>
                  Remedial action
                  <span style={{ 
                    display: 'inline-block', 
                    marginLeft: '5px',
                    cursor: 'help',
                    backgroundColor: cssVar.info,
                    color: 'white',
                    borderRadius: '50%',
                    width: '16px',
                    height: '16px',
                    fontSize: '12px',
                    textAlign: 'center',
                    lineHeight: '16px'
                  }}>?</span>
                </th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '80px' }}>Code</th>
                <th style={{ padding: '10px', border: `1px solid ${cssVar.border}`, width: '60px' }}></th>
              </tr>
            </thead>
            <tbody>
              {observations.map((obs, index) => (
                <tr key={obs.id}>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}`, textAlign: 'center' }}>
                    <span style={{ 
                      backgroundColor: cssVar.success,
                      color: 'white',
                      borderRadius: '4px',
                      padding: '2px 8px',
                      fontSize: '12px'
                    }}>
                      {String(index + 1).padStart(3, '0')}
                    </span>
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <input
                      type="text"
                      value={obs.itemNo}
                      onChange={(e) => updateObservation(index, 'itemNo', e.target.value)}
                      style={{ width: '100%', border: `1px solid ${cssVar.border}`, borderRadius: '4px', padding: '4px' }}
                    />
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <input
                      type="text"
                      value={obs.inspectionScheduleItemNo}
                      onChange={(e) => updateObservation(index, 'inspectionScheduleItemNo', e.target.value)}
                      style={{ width: '100%', border: `1px solid ${cssVar.border}`, borderRadius: '4px', padding: '4px' }}
                    />
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <textarea
                      value={obs.observationsAndRecommendations}
                      readOnly
                      onClick={() => editObservation(index)}
                      style={{ 
                        width: '100%', 
                        border: `1px solid ${cssVar.border}`, 
                        borderRadius: '4px', 
                        padding: '4px',
                        minHeight: '60px',
                        resize: 'vertical',
                        cursor: 'pointer',
                        backgroundColor: cssVar.bgSecondary
                      }}
                      placeholder="Click to edit observation..."
                    />
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <input
                      type="text"
                      value={obs.location}
                      readOnly
                      onClick={() => editObservation(index)}
                      style={{ width: '100%', border: `1px solid ${cssVar.border}`, borderRadius: '4px', padding: '4px', cursor: 'pointer', backgroundColor: cssVar.bgSecondary }}
                    />
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <input
                      type="text"
                      value={obs.dbCircuitReference}
                      readOnly
                      onClick={() => editObservation(index)}
                      style={{ width: '100%', border: `1px solid ${cssVar.border}`, borderRadius: '4px', padding: '4px', cursor: 'pointer', backgroundColor: cssVar.bgSecondary }}
                    />
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <button
                      type="button"
                      style={{
                        width: '100%',
                        padding: '4px',
                        backgroundColor: cssVar.error,
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      🔒
                    </button>
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}` }}>
                    <select
                      value={obs.code}
                      onChange={(e) => updateObservation(index, 'code', e.target.value)}
                      style={{ 
                        width: '100%', 
                        border: `1px solid ${cssVar.border}`, 
                        borderRadius: '4px', 
                        padding: '4px',
                        backgroundColor: obs.code ? observationCodes.find(c => c.code === obs.code)?.color : 'white',
                        color: obs.code && ['C1', 'C2', 'C3', 'N/A', 'N/V'].includes(obs.code) ? 'white' : 'black'
                      }}
                    >
                      <option value="">--</option>
                      {observationCodes.map(code => (
                        <option key={code.code} value={code.code}>{code.code}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '5px', border: `1px solid ${cssVar.border}`, textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={() => removeObservation(index)}
                      style={{
                        backgroundColor: cssVar.error,
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '4px 8px',
                        cursor: 'pointer'
                      }}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ObservationEditModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingObservation(null);
          setEditingIndex(undefined);
        }}
        onSave={handleSaveObservation}
        observation={editingObservation}
        observationIndex={editingIndex}
      />

      {cameraOpen && (
        <ObservationCamera
          onObservationCaptured={handleObservationCaptured}
          onClose={() => setCameraOpen(false)}
          certificateId={certificate.id || ''}
        />
      )}
    </div>
  );
};