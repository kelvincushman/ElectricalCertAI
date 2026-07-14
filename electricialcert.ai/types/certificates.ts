// Certificate Types and Interfaces

export type CertificateType = 'EICR' | 'MW' | 'EIC' | 'EICS' | 'EDN' | 'MW3' | 'SCC' | 'EVCR';

export interface CertificateBase {
  id?: string;
  certificate_no: string;
  type: CertificateType;
  status: 'draft' | 'completed' | 'review';
  created_at?: string;
  modified_date?: string;
  user_id?: string;
  
  // Client Details
  client_name: string;
  client_address: string;
  client_phone?: string;
  client_email?: string;
  
  // Installation Details
  installation_address: string;
  installation_postcode?: string;
  occupier?: string;
  installation_description?: string;
  
  // Inspector Details
  inspector_name: string;
  inspector_registration?: string;
  inspector_signature?: string;
  inspection_date: string;
  
  // Company Details
  company_name?: string;
  company_address?: string;
  company_phone?: string;
  company_email?: string;
  
  // Additional fields
  notes?: string;
  ai_suggestions?: Record<string, any>;
}

// EICR - Electrical Installation Condition Report
export interface EICRCertificate extends CertificateBase {
  type: 'EICR';
  
  // EICR Specific Fields
  purpose_of_report: 'Landlord' | 'Change of Occupancy' | 'Insurance' | 'Other';
  overall_assessment: 'Satisfactory' | 'Unsatisfactory';
  next_inspection_date?: string;
  
  // Supply Characteristics
  supply_type: 'TN-S' | 'TN-C-S' | 'TT' | 'IT' | 'Other';
  nominal_voltage: number;
  nominal_frequency: number;
  prospective_fault_current: number;
  external_earth_fault_loop_impedance: number;
  
  // Main Switch/Fuse
  main_switch_type: string;
  main_switch_rating: number;
  main_switch_voltage_rating: number;
  
  // Observations
  observations: EICRObservation[];
  
  // Test Results
  test_results: TestResult[];
}

export interface EICRObservation {
  item: {
    id: string;
    code: string;
    description: string;
    category: 'C1' | 'C2' | 'C3' | 'FI' | 'NOTE';
    section: string;
    subsection?: string;
  };
  location?: string;
  notes?: string;
}

// Minor Works Certificate
export interface MinorWorksCertificate extends CertificateBase {
  type: 'MW';
  
  // Minor Works Specific
  work_description: string;
  work_location: string;
  
  // Circuit Details
  circuit_description: string;
  circuit_reference: string;
  overcurrent_device_type: string;
  overcurrent_device_rating: number;
  
  // Test Results (simplified)
  earth_fault_loop_impedance: number;
  insulation_resistance_live_earth: number;
  insulation_resistance_neutral_earth: number;
  insulation_resistance_live_neutral: number;
  polarity_correct: boolean;
  rcd_test_time?: number;
  
  // Comments
  comments?: string;
}

// EIC - Electrical Installation Certificate
export interface EICCertificate extends CertificateBase {
  type: 'EIC';
  
  // Installation Details
  new_installation: boolean;
  alteration_addition: boolean;
  
  // Extent of Installation
  extent_covered: string;
  number_of_circuits: number;
  
  // Design Details
  design_by: string;
  design_date: string;
  construction_by: string;
  construction_date: string;
  
  // Supply Characteristics (similar to EICR)
  supply_type: 'TN-S' | 'TN-C-S' | 'TT' | 'IT' | 'Other';
  nominal_voltage: number;
  nominal_frequency: number;
  prospective_fault_current: number;
  external_earth_fault_loop_impedance: number;
  
  // Protective Devices
  main_protective_device: string;
  main_switch_type: string;
  main_switch_rating: number;
  
  // Circuit Details
  circuits: EICCircuit[];
  
  // Test Results
  test_results: TestResult[];
  
  // Schedules
  schedule_of_inspections: ScheduleItem[];
  schedule_of_test_results: TestResult[];
}

export interface EICCircuit {
  id: string;
  reference: string;
  description: string;
  type: string;
  rating: number;
  cable_size: string;
  cable_type: string;
  length: number;
}

export interface TestResult {
  id: string;
  circuit_reference: string;
  circuit_description: string;
  
  // Continuity
  r1_r2?: number;
  r2?: number;
  
  // Insulation Resistance
  insulation_resistance_live_live?: number;
  insulation_resistance_live_earth?: number;
  insulation_resistance_live_neutral?: number;
  
  // Earth Fault Loop Impedance
  zs?: number;
  
  // RCD Tests
  rcd_time_x1?: number;
  rcd_time_x5?: number;
  
  // Polarity
  polarity?: 'Correct' | 'Incorrect' | 'N/A';
  
  // Phase Sequence
  phase_sequence?: 'Correct' | 'Incorrect' | 'N/A';
}

export interface ScheduleItem {
  id: string;
  item: string;
  outcome: 'Pass' | 'Fail' | 'N/A' | 'LIM';
  comments?: string;
}

// EICS - Electrical Installation Certificate (Short)
export interface EICSCertificate extends CertificateBase {
  type: 'EICS';
  
  // EICS Specific Fields (for single circuits or small installations)
  circuit_description: string;
  circuit_reference: string;
  
  // Installation extent
  extent_of_installation: string;
  
  // New circuit details
  new_circuit_details: {
    from: string;
    to: string;
    cable_type: string;
    cable_size: string;
    reference_method: string;
    overcurrent_device: string;
    rating: number;
  };
  
  // Test Results (simplified)
  continuity_protective_conductors: number;
  insulation_resistance: number;
  polarity: 'Correct' | 'Incorrect';
  earth_fault_loop_impedance: number;
  rcd_operation?: number;
}

// EDN - Electrical Danger Notice
export interface EDNCertificate extends CertificateBase {
  type: 'EDN';
  
  // Danger Details
  danger_present: string;
  danger_location: string;
  
  // Action Required
  immediate_action: string;
  remedial_action_required: string;
  
  // Risk Level
  risk_level: 'Immediate' | 'Urgent' | 'Advisory';
  
  // Isolation Details
  supply_isolated: boolean;
  isolation_location?: string;
  isolation_method?: string;
  
  // Warning Details
  warning_notice_location: string;
  responsible_person_informed: string;
  date_informed: string;
}

// MW3 - Minor Works Multi-item Certificate
export interface MW3Certificate extends CertificateBase {
  type: 'MW3';
  
  // Multiple work items
  work_items: Array<{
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
  }>;
  
  // Overall details
  existing_installation_satisfactory: boolean;
  comments?: string;
}

// SCC - Single Circuit Certificate
export interface SCCCertificate extends CertificateBase {
  type: 'SCC';
  
  // Circuit Details
  circuit_designation: string;
  circuit_conductor_size: string;
  circuit_cable_type: string;
  
  // Protection
  overcurrent_device_type: string;
  overcurrent_device_rating: number;
  
  // Test Results
  continuity_r1_r2: number;
  insulation_resistance: number;
  polarity: 'Correct' | 'Incorrect';
  earth_fault_loop_impedance: number;
  
  // RCD if applicable
  rcd_type?: string;
  rcd_rating?: number;
  rcd_test_time?: number;
}

// EVCR - Electrical Visual Condition Report
export interface EVCRCertificate extends CertificateBase {
  type: 'EVCR';
  
  // Visual Inspection Only
  areas_inspected: string[];
  limitations: string;
  
  // General Condition
  overall_condition: 'Good' | 'Fair' | 'Poor' | 'Dangerous';
  
  // Observations
  visual_observations: Array<{
    id: string;
    location: string;
    observation: string;
    severity: 'Advisory' | 'Requires Improvement' | 'Potentially Dangerous' | 'Dangerous';
    photo_reference?: string;
  }>;
  
  // Recommendations
  immediate_actions: string[];
  recommendations: string[];
  further_investigation_required: boolean;
  full_inspection_recommended: boolean;
}

// Form sections for navigation
export type CertificateSection = 
  | 'client_details'
  | 'installation_details'
  | 'danger_details'
  | 'circuit_details'
  | 'visual_details'
  | 'designer_details'
  | 'supply_characteristics'
  | 'inspection_schedule'
  | 'observations'
  | 'test_results'
  | 'declaration'
  | 'summary';

// Validation rules
export interface ValidationRule {
  field: string;
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  message: string;
}

// Certificate templates
export const certificateTemplates: Record<CertificateType, Partial<CertificateBase>> = {
  EICR: {
    type: 'EICR',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  MW: {
    type: 'MW',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  EIC: {
    type: 'EIC',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  EICS: {
    type: 'EICS',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  EDN: {
    type: 'EDN',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  MW3: {
    type: 'MW3',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  SCC: {
    type: 'SCC',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  },
  EVCR: {
    type: 'EVCR',
    status: 'draft',
    inspection_date: new Date().toISOString().split('T')[0],
  }
};

// Field suggestions for AI
export interface FieldSuggestion {
  field: string;
  value: any;
  confidence: number;
  source: 'ai' | 'history' | 'regulation';
  reason?: string;
}