import React, { useState } from 'react';
import { CertificateBase } from '../../types/certificates';
import { CascadingDropdowns } from '../form-inputs/CascadingDropdowns';
import { HierarchicalDropdown } from '../form-inputs/HierarchicalDropdown';
import { 
  mcbOptions, 
  cableOptions, 
  installationMethodOptions,
  earthingSystemOptions 
} from '../../data/hierarchicalOptions';

interface CircuitDetailsAdvancedProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
}

export const CircuitDetailsAdvanced: React.FC<CircuitDetailsAdvancedProps> = ({
  certificate,
  onFieldUpdate,
  errors
}) => {
  const [mcbValues, setMcbValues] = useState({
    type: '',
    rating: ''
  });

  const [cableValues, setCableValues] = useState({
    type: '',
    size: ''
  });

  const [methodValues, setMethodValues] = useState({
    category: '',
    method: ''
  });

  const handleMcbChange = (levelId: string, value: string, allValues: Record<string, string>) => {
    setMcbValues(allValues);
    
    // If rating is selected, update certificate with metadata
    if (levelId === 'rating' && value) {
      const selectedOption = mcbOptions.find(opt => opt.value === value);
      if (selectedOption?.metadata?.max_zs) {
        onFieldUpdate({
          mcb_type: allValues.type,
          mcb_rating: value,
          max_zs: selectedOption.metadata.max_zs
        });
      }
    }
  };

  const handleCableChange = (levelId: string, value: string, allValues: Record<string, string>) => {
    setCableValues(allValues);
    
    // If size is selected, update certificate with metadata
    if (levelId === 'size' && value) {
      const selectedOption = cableOptions.find(opt => opt.value === value);
      if (selectedOption?.metadata?.current_rating) {
        onFieldUpdate({
          cable_type: allValues.type,
          cable_size: value,
          cable_current_rating: selectedOption.metadata.current_rating
        });
      }
    }
  };

  const handleMethodChange = (levelId: string, value: string, allValues: Record<string, string>) => {
    setMethodValues(allValues);
    
    if (levelId === 'method' && value) {
      onFieldUpdate({
        installation_method: value
      });
    }
  };

  const handleEarthingChange = (value: string, metadata?: Record<string, any>) => {
    onFieldUpdate({
      earthing_system: value,
      earthing_description: metadata?.description || ''
    });
  };

  return (
    <div className="section-form circuit-details-advanced">
      <h2>Circuit Details (Advanced)</h2>

      <div className="form-section">
        <h3>MCB Selection</h3>
        <CascadingDropdowns
          levels={[
            { id: 'type', label: 'MCB Type', required: true },
            { id: 'rating', label: 'Rating', required: true }
          ]}
          options={mcbOptions}
          values={mcbValues}
          onChange={handleMcbChange}
          errors={errors}
        />
        {(certificate as any).max_zs && (
          <div className="calculated-value">
            <label>Maximum Zs:</label>
            <span>{(certificate as any).max_zs} Ω</span>
          </div>
        )}
      </div>

      <div className="form-section">
        <h3>Cable Selection</h3>
        <CascadingDropdowns
          levels={[
            { id: 'type', label: 'Cable Type', required: true },
            { id: 'size', label: 'Cable Size', required: true }
          ]}
          options={cableOptions}
          values={cableValues}
          onChange={handleCableChange}
          errors={errors}
        />
        {(certificate as any).cable_current_rating && (
          <div className="calculated-value">
            <label>Current Rating:</label>
            <span>{(certificate as any).cable_current_rating} A</span>
          </div>
        )}
      </div>

      <div className="form-section">
        <h3>Installation Method</h3>
        <CascadingDropdowns
          levels={[
            { id: 'category', label: 'Installation Category', required: true },
            { id: 'method', label: 'Reference Method', required: true }
          ]}
          options={installationMethodOptions}
          values={methodValues}
          onChange={handleMethodChange}
          errors={errors}
        />
      </div>

      <div className="form-section">
        <h3>Earthing System</h3>
        <HierarchicalDropdown
          id="earthing_system"
          label="Select Earthing System"
          options={earthingSystemOptions}
          value={(certificate as any).earthing_system || ''}
          onChange={handleEarthingChange}
          required={true}
          error={errors.earthing_system}
        />
        {(certificate as any).earthing_description && (
          <div className="system-description">
            <p>{(certificate as any).earthing_description}</p>
          </div>
        )}
      </div>

      <style>{`
        .circuit-details-advanced {
          max-width: 800px;
        }

        .form-section {
          background: #f5f5f7;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
        }

        .form-section h3 {
          margin: 0 0 20px 0;
          font-size: 18px;
          color: #1d1d1f;
        }

        .calculated-value {
          margin-top: 16px;
          padding: 12px;
          background: white;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .calculated-value label {
          color: #1a1a1a;
          font-size: 14px;
        }

        .calculated-value span {
          font-size: 18px;
          font-weight: 600;
          color: #007AFF;
        }

        .system-description {
          margin-top: 12px;
          padding: 12px;
          background: #e8f2ff;
          border-radius: 8px;
          border-left: 3px solid #007AFF;
        }

        .system-description p {
          margin: 0;
          color: #1d1d1f;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .form-section {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
};