import { 
  CertificateBase, 
  EICRCertificate, 
  MinorWorksCertificate,
  EICCertificate 
} from '../types/certificates';
import { 
  getMaxZs, 
  isZsCompliant, 
  isVoltageDropAcceptable,
  calculateVoltageDrop,
  getMinimumCPC,
  getRequiredDisconnectionTime
} from '../utils/electricalCalculations';

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  regulations: RegulationReference[];
}

export interface ValidationError {
  field: string;
  message: string;
  regulation?: string;
  severity: 'critical' | 'major' | 'minor';
}

export interface ValidationWarning {
  field: string;
  message: string;
  regulation?: string;
  recommendation?: string;
}

export interface RegulationReference {
  regulation: string;
  description: string;
  requirement: string;
}

export class BS7671Validator {
  validateCertificate(certificate: CertificateBase): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    const regulations: RegulationReference[] = [];

    // Common validations
    this.validateCommonFields(certificate, errors, warnings, regulations);

    // Certificate-specific validations
    switch (certificate.type) {
      case 'EICR':
        this.validateEICR(certificate as EICRCertificate, errors, warnings, regulations);
        break;
      case 'MW':
        this.validateMinorWorks(certificate as MinorWorksCertificate, errors, warnings, regulations);
        break;
      case 'EIC':
        this.validateEIC(certificate as EICCertificate, errors, warnings, regulations);
        break;
    }

    return {
      isValid: errors.filter(e => e.severity === 'critical').length === 0,
      errors,
      warnings,
      regulations
    };
  }

  private validateCommonFields(
    certificate: CertificateBase,
    errors: ValidationError[],
    warnings: ValidationWarning[],
    regulations: RegulationReference[]
  ) {
    // Regulation 514.12.1 - Identification
    if (!certificate.client_name || !certificate.client_address) {
      errors.push({
        field: 'client_details',
        message: 'Client identification required',
        regulation: '514.12.1',
        severity: 'major'
      });
      
      regulations.push({
        regulation: '514.12.1',
        description: 'Labelling and identification',
        requirement: 'Every installation shall be provided with appropriate documentation'
      });
    }

    // Regulation 644.1 - Initial verification
    if (!certificate.inspector_name || !certificate.inspection_date) {
      errors.push({
        field: 'inspector_details',
        message: 'Inspector details and date required for initial verification',
        regulation: '644.1',
        severity: 'critical'
      });
    }

    // Check inspector qualifications
    if (certificate.inspector_registration) {
      const validSchemes = ['NICEIC', 'NAPIT', 'ELECSA', 'STROMA', 'CERTSURE'];
      const hasValidScheme = validSchemes.some(scheme => 
        certificate.inspector_registration?.toUpperCase().includes(scheme)
      );
      
      if (!hasValidScheme) {
        warnings.push({
          field: 'inspector_registration',
          message: 'Registration number should include recognized scheme',
          recommendation: 'Include scheme name (e.g., NICEIC/12345)'
        });
      }
    }
  }

  private validateEICR(
    certificate: EICRCertificate,
    errors: ValidationError[],
    warnings: ValidationWarning[],
    regulations: RegulationReference[]
  ) {
    // Regulation 651.2 - Periodic inspection interval
    if (!certificate.next_inspection_date) {
      warnings.push({
        field: 'next_inspection_date',
        message: 'Next inspection date should be specified',
        regulation: '651.2',
        recommendation: 'Domestic: 10 years or change of occupancy. Rental: 5 years.'
      });
    }

    // Regulation 411.3.3 - Maximum Zs values
    if (certificate.test_results) {
      certificate.test_results.forEach((result, index) => {
        if (result.zs) {
          // This would need device type and rating from circuit details
          // For now, we'll check against common values
          if (result.zs > 2.19) { // 20A Type B MCB typical max
            warnings.push({
              field: `test_results[${index}].zs`,
              message: `Zs value (${result.zs}Ω) may be too high`,
              regulation: '411.3.3',
              recommendation: 'Verify against protective device characteristics'
            });
          }
        }

        // Regulation 612.3.2 - Minimum insulation resistance
        if (result.insulation_resistance_live_earth && result.insulation_resistance_live_earth < 1.0) {
          errors.push({
            field: `test_results[${index}].insulation_resistance`,
            message: `Insulation resistance (${result.insulation_resistance_live_earth}MΩ) below minimum`,
            regulation: '612.3.2',
            severity: 'critical'
          });
          
          regulations.push({
            regulation: '612.3.2',
            description: 'Insulation resistance',
            requirement: 'Minimum 1.0 MΩ for circuits up to 500V'
          });
        }
      });
    }

    // Check observations compliance
    if (certificate.observations) {
      const c1Count = certificate.observations.filter(o => o.item.category === 'C1').length;
      const c2Count = certificate.observations.filter(o => o.item.category === 'C2').length;

      if (c1Count > 0) {
        errors.push({
          field: 'observations',
          message: `${c1Count} C1 (Danger present) observations require immediate action`,
          regulation: '634.2',
          severity: 'critical'
        });
      }

      if (c2Count > 0) {
        errors.push({
          field: 'observations',
          message: `${c2Count} C2 (Potentially dangerous) observations require urgent remedial action`,
          regulation: '634.2',
          severity: 'major'
        });
      }

      // Overall assessment validation
      const expectedAssessment = (c1Count > 0 || c2Count > 0) ? 'Unsatisfactory' : 'Satisfactory';
      if (certificate.overall_assessment !== expectedAssessment) {
        errors.push({
          field: 'overall_assessment',
          message: `Overall assessment should be '${expectedAssessment}' based on observations`,
          regulation: '634.2',
          severity: 'major'
        });
      }
    }

    // Regulation 514.9 - Diagrams and documentation
    if (!certificate.extent_of_installation) {
      warnings.push({
        field: 'extent_of_installation',
        message: 'Extent of installation covered should be clearly defined',
        regulation: '514.9.1'
      });
    }

    // Supply characteristics validation
    this.validateSupplyCharacteristics(certificate, errors, warnings, regulations);
  }

  private validateMinorWorks(
    certificate: MinorWorksCertificate,
    errors: ValidationError[],
    warnings: ValidationWarning[],
    regulations: RegulationReference[]
  ) {
    // Regulation 631.3 - Verification of minor works
    if (!certificate.work_description || certificate.work_description.length < 10) {
      errors.push({
        field: 'work_description',
        message: 'Detailed description of work required',
        regulation: '631.3',
        severity: 'major'
      });
    }

    // Check Zs compliance
    if (certificate.earth_fault_loop_impedance && 
        certificate.overcurrent_device_type && 
        certificate.overcurrent_device_rating) {
      
      const maxZs = getMaxZs(
        certificate.overcurrent_device_type,
        certificate.overcurrent_device_rating
      );

      if (maxZs) {
        const compliance = isZsCompliant(
          certificate.earth_fault_loop_impedance,
          certificate.overcurrent_device_type,
          certificate.overcurrent_device_rating
        );

        if (!compliance.compliant) {
          errors.push({
            field: 'earth_fault_loop_impedance',
            message: `Zs (${certificate.earth_fault_loop_impedance}Ω) exceeds maximum (${compliance.maxZs}Ω)`,
            regulation: '411.4.5',
            severity: 'critical'
          });
        }
      }
    }

    // RCD testing if applicable
    if (certificate.rcd_test_time !== undefined) {
      // Regulation 411.3.3 - RCD operating times
      if (certificate.rcd_test_time > 300) { // 300ms for 1x test
        errors.push({
          field: 'rcd_test_time',
          message: `RCD test time (${certificate.rcd_test_time}ms) exceeds maximum`,
          regulation: '411.3.3',
          severity: 'major'
        });
      }

      regulations.push({
        regulation: '411.3.3',
        description: 'RCD protection',
        requirement: 'RCD shall disconnect in required time'
      });
    }
  }

  private validateEIC(
    certificate: EICCertificate,
    errors: ValidationError[],
    warnings: ValidationWarning[],
    regulations: RegulationReference[]
  ) {
    // Regulation 610.1 - Initial verification required
    if (!certificate.new_installation && !certificate.addition_to_existing && !certificate.alteration_to_existing) {
      errors.push({
        field: 'installation_type',
        message: 'Type of installation work must be specified',
        regulation: '610.1',
        severity: 'major'
      });
    }

    // Design details validation
    if (!certificate.number_of_circuits || certificate.number_of_circuits < 1) {
      errors.push({
        field: 'number_of_circuits',
        message: 'Number of circuits must be specified',
        regulation: '514.9.1',
        severity: 'major'
      });
    }

    // Maximum demand validation
    if (certificate.max_demand && certificate.main_switch_rating) {
      if (certificate.max_demand > certificate.main_switch_rating) {
        warnings.push({
          field: 'max_demand',
          message: `Maximum demand (${certificate.max_demand}A) exceeds main switch rating (${certificate.main_switch_rating}A)`,
          regulation: '311.1',
          recommendation: 'Apply diversity or upgrade main switch'
        });
      }
    }
  }

  private validateSupplyCharacteristics(
    certificate: any,
    errors: ValidationError[],
    warnings: ValidationWarning[],
    regulations: RegulationReference[]
  ) {
    // Regulation 313.1 - Supply characteristics
    if (!certificate.supply_type) {
      errors.push({
        field: 'supply_type',
        message: 'Supply system type must be identified',
        regulation: '313.1',
        severity: 'major'
      });
    }

    // Voltage validation
    if (certificate.nominal_voltage) {
      const validVoltages = [230, 400, 415]; // Common UK voltages
      if (!validVoltages.includes(certificate.nominal_voltage)) {
        warnings.push({
          field: 'nominal_voltage',
          message: `Unusual voltage (${certificate.nominal_voltage}V) - verify correct`,
          regulation: '313.1'
        });
      }
    }

    // Frequency validation
    if (certificate.nominal_frequency && certificate.nominal_frequency !== 50) {
      warnings.push({
        field: 'nominal_frequency',
        message: `Non-standard frequency (${certificate.nominal_frequency}Hz)`,
        regulation: '313.1'
      });
    }

    // PFC validation
    if (certificate.prospective_fault_current) {
      if (certificate.prospective_fault_current < 0.1) {
        warnings.push({
          field: 'prospective_fault_current',
          message: 'Very low PFC - check earth fault loop impedance',
          regulation: '434.5.1'
        });
      } else if (certificate.prospective_fault_current > 16) {
        warnings.push({
          field: 'prospective_fault_current',
          message: 'High PFC - verify protective device breaking capacity',
          regulation: '434.5.1',
          recommendation: 'Ensure protective devices rated for fault level'
        });
      }
    }

    // Ze validation for different earthing systems
    if (certificate.external_earth_fault_loop_impedance && certificate.supply_type) {
      const maxZe = {
        'TN-S': 0.8,
        'TN-C-S': 0.35,
        'TT': 200, // Much higher for TT systems
        'IT': null
      };

      const max = maxZe[certificate.supply_type];
      if (max && certificate.external_earth_fault_loop_impedance > max) {
        warnings.push({
          field: 'external_earth_fault_loop_impedance',
          message: `Ze (${certificate.external_earth_fault_loop_impedance}Ω) high for ${certificate.supply_type} system`,
          regulation: '411.4.5',
          recommendation: `Typical maximum for ${certificate.supply_type}: ${max}Ω`
        });
      }
    }

    regulations.push({
      regulation: '313.1',
      description: 'Supply characteristics and external influences',
      requirement: 'Nature of supply and external influences shall be determined'
    });
  }

  // Additional validation methods for specific scenarios
  validateTestInstruments(instruments: any[]): ValidationWarning[] {
    const warnings: ValidationWarning[] = [];
    
    instruments.forEach((instrument, index) => {
      // Check calibration date
      if (instrument.calibration_date) {
        const calibrationDate = new Date(instrument.calibration_date);
        const yearsSinceCalibration = (Date.now() - calibrationDate.getTime()) / (365 * 24 * 60 * 60 * 1000);
        
        if (yearsSinceCalibration > 1) {
          warnings.push({
            field: `test_instruments[${index}]`,
            message: `${instrument.name} calibration may be due`,
            regulation: '612.1',
            recommendation: 'Annual calibration recommended'
          });
        }
      }
    });

    return warnings;
  }

  validateCircuitDesign(
    loadCurrent: number,
    cableSize: number,
    cableLength: number,
    voltageRating: number = 230
  ): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    const regulations: RegulationReference[] = [];

    // Calculate voltage drop
    const voltageDrop = calculateVoltageDrop(loadCurrent, cableLength, cableSize);
    const voltageDropAcceptable = isVoltageDropAcceptable(voltageDrop, voltageRating);

    if (!voltageDropAcceptable) {
      errors.push({
        field: 'voltage_drop',
        message: `Voltage drop (${voltageDrop.toFixed(2)}V) exceeds 3% limit`,
        regulation: '525',
        severity: 'major'
      });

      regulations.push({
        regulation: '525',
        description: 'Voltage drop in consumers installations',
        requirement: 'Voltage drop shall not exceed 3% for lighting or 5% for other uses'
      });
    }

    return { isValid: errors.length === 0, errors, warnings, regulations };
  }
}