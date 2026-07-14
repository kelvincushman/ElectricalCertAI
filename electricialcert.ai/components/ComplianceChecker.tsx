import React, { useState, useEffect } from 'react';
import { CertificateBase } from '../types/certificates';
import { BS7671Validator, ValidationResult } from '../services/bs7671Validator';
import { useElectricalCalculations } from '../hooks/useElectricalCalculations';
import './ComplianceChecker.css';

interface ComplianceCheckerProps {
  certificate: CertificateBase;
  onComplianceUpdate?: (isCompliant: boolean) => void;
}

export const ComplianceChecker: React.FC<ComplianceCheckerProps> = ({
  certificate,
  onComplianceUpdate
}) => {
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [autoCheck, setAutoCheck] = useState(true);
  
  // Extract circuit data for calculations
  const circuitData = {
    cableLength: (certificate as any).cable_length || 0,
    liveConductorSize: (certificate as any).cable_size || 2.5,
    cpcSize: (certificate as any).cpc_size || 2.5,
    ze: (certificate as any).external_earth_fault_loop_impedance || 0,
    deviceType: (certificate as any).device_type || 'MCB Type B',
    deviceRating: (certificate as any).device_rating || 32,
    loadCurrent: (certificate as any).load_current || 20,
    nominalVoltage: (certificate as any).nominal_voltage || 230,
    measuredZs: (certificate as any).measured_zs || 0
  };

  const calculationResults = useElectricalCalculations(circuitData);

  useEffect(() => {
    if (autoCheck) {
      validateCertificate();
    }
  }, [certificate, autoCheck]);

  const validateCertificate = () => {
    const validator = new BS7671Validator();
    const result = validator.validateCertificate(certificate);
    setValidationResult(result);
    
    if (onComplianceUpdate) {
      onComplianceUpdate(result.isValid);
    }
  };

  const getComplianceStatus = () => {
    if (!validationResult) return 'checking';
    
    const criticalErrors = validationResult.errors.filter(e => e.severity === 'critical').length;
    const majorErrors = validationResult.errors.filter(e => e.severity === 'major').length;
    
    if (criticalErrors > 0) return 'critical';
    if (majorErrors > 0) return 'major';
    if (validationResult.warnings.length > 0) return 'warning';
    return 'compliant';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return '#FF3B30';
      case 'major': return '#FF9500';
      case 'warning': return '#FFCC00';
      case 'compliant': return '#34C759';
      default: return '#6e6e73';
    }
  };

  const status = getComplianceStatus();
  const statusColor = getStatusColor(status);

  return (
    <div className="compliance-checker">
      <div 
        className={`compliance-header ${status}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="compliance-status">
          <span 
            className="status-indicator" 
            style={{ backgroundColor: statusColor }}
          />
          <span className="status-text">
            {status === 'critical' && 'Critical Issues Found'}
            {status === 'major' && 'Major Issues Found'}
            {status === 'warning' && 'Warnings'}
            {status === 'compliant' && 'BS 7671 Compliant'}
            {status === 'checking' && 'Checking Compliance...'}
          </span>
        </div>
        
        <div className="compliance-summary">
          {validationResult && (
            <>
              <span className="error-count">
                {validationResult.errors.length} errors
              </span>
              <span className="warning-count">
                {validationResult.warnings.length} warnings
              </span>
            </>
          )}
          <span className="expand-icon">
            {isExpanded ? '−' : '+'}
          </span>
        </div>
      </div>

      {isExpanded && validationResult && (
        <div className="compliance-details">
          {/* Critical Errors */}
          {validationResult.errors.filter(e => e.severity === 'critical').length > 0 && (
            <div className="compliance-section critical">
              <h3>Critical Issues - Immediate Action Required</h3>
              {validationResult.errors
                .filter(e => e.severity === 'critical')
                .map((error, index) => (
                  <div key={index} className="compliance-item">
                    <div className="item-header">
                      <span className="field-name">{error.field}</span>
                      {error.regulation && (
                        <span className="regulation">Reg {error.regulation}</span>
                      )}
                    </div>
                    <p className="error-message">{error.message}</p>
                  </div>
                ))}
            </div>
          )}

          {/* Major Errors */}
          {validationResult.errors.filter(e => e.severity === 'major').length > 0 && (
            <div className="compliance-section major">
              <h3>Major Issues</h3>
              {validationResult.errors
                .filter(e => e.severity === 'major')
                .map((error, index) => (
                  <div key={index} className="compliance-item">
                    <div className="item-header">
                      <span className="field-name">{error.field}</span>
                      {error.regulation && (
                        <span className="regulation">Reg {error.regulation}</span>
                      )}
                    </div>
                    <p className="error-message">{error.message}</p>
                  </div>
                ))}
            </div>
          )}

          {/* Warnings */}
          {validationResult.warnings.length > 0 && (
            <div className="compliance-section warnings">
              <h3>Warnings & Recommendations</h3>
              {validationResult.warnings.map((warning, index) => (
                <div key={index} className="compliance-item">
                  <div className="item-header">
                    <span className="field-name">{warning.field}</span>
                    {warning.regulation && (
                      <span className="regulation">Reg {warning.regulation}</span>
                    )}
                  </div>
                  <p className="warning-message">{warning.message}</p>
                  {warning.recommendation && (
                    <p className="recommendation">
                      <strong>Recommendation:</strong> {warning.recommendation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Calculation Results */}
          {calculationResults.warnings.length > 0 && (
            <div className="compliance-section calculations">
              <h3>Calculation Warnings</h3>
              {calculationResults.warnings.map((warning, index) => (
                <div key={index} className="compliance-item">
                  <p className="warning-message">{warning}</p>
                </div>
              ))}
            </div>
          )}

          {/* Regulations Reference */}
          {validationResult.regulations.length > 0 && (
            <div className="compliance-section regulations">
              <h3>Relevant Regulations</h3>
              {validationResult.regulations.map((reg, index) => (
                <div key={index} className="regulation-item">
                  <div className="regulation-header">
                    <strong>Regulation {reg.regulation}</strong>
                  </div>
                  <p className="regulation-desc">{reg.description}</p>
                  <p className="regulation-req">{reg.requirement}</p>
                </div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="compliance-actions">
            <button 
              className="btn-recheck"
              onClick={validateCertificate}
            >
              Re-check Compliance
            </button>
            <button 
              className="btn-export"
              onClick={() => {
                // Export compliance report
                const report = JSON.stringify(validationResult, null, 2);
                const blob = new Blob([report], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `compliance-report-${certificate.certificate_no}.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Export Report
            </button>
            <label className="auto-check">
              <input
                type="checkbox"
                checked={autoCheck}
                onChange={(e) => setAutoCheck(e.target.checked)}
              />
              Auto-check on changes
            </label>
          </div>
        </div>
      )}
    </div>
  );
};