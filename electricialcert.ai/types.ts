

export interface CircuitBreaker {
  id: string; 
  label: string;
  amperage: string;
  state: 'ON' | 'OFF' | 'TRIPPED' | 'UNKNOWN';
}

export interface PhotoAnalysisResponse {
    breakers: CircuitBreaker[];
}

export interface VideoAnalysisResponse {
    guidance: string | null;
    breakers: CircuitBreaker[];
}

export const CERTIFICATE_TYPE_OPTIONS = {
  '1': 'Electrical Installation Certificate (EIC) BS 7671:2018+A3:2024',
  '2': 'EIC - single signature (EICS) BS 7671:2018+A3:2024',
  '3': 'Electrical Installation Condition Report (EICR) BS 7671:2018+A3:2024',
  '4': 'Minor Electrical Installation Works Certificate (MEIWC) BS 7671:2018+A3:2024',
  '5': 'Emergency Lighting Completion Certificate (EMCR) BS 5266-1:2016',
  '6': 'Emergency Lighting Periodic Inspection & Testing Certificate (EMPR) BS 5266-1:2016',
  '7': 'Emergency Lighting Design Certificate (EMDR) BS 5266-1:2016',
  '8': 'Emergency Lighting Installation Certificate (EMIR) BS 5266-1:2016',
  '9': 'Emergency Lighting Verification Certificate (EMVR) BS 5266-1:2016',
  '10': 'Fire Alarm Installation Certificate (FASINSTALL) BS 5839-1:2017',
  '11': 'Fire Alarm Design Certificate (FASDESIGN) BS 5839-1:2017',
  '12': 'Fire Alarm Commissioning Certificate (FASCOMM) BS 5839-1:2017',
  '13': 'Fire Alarm Acceptance Certificate (FASACCEPT) BS 5839-1:2017',
  '14': 'Fire Alarm Verification Certificate (FASVERIFY) BS 5839-1:2017',
  '15': 'Fire Alarm Inspection & Servicing Report (FASSERVICE) BS 5839-1:2017',
  '16': 'Fire Alarm Modification Certificate (FASMOD) BS 5839-1:2017',
  '17': 'Fire Alarm DIC Certificate (FASDIC) BS 5839-6:2019',
  '18': 'Fire Alarm Acceptance Certificate (FASACCEPT6) BS 5839-6:2019',
  '19': 'Fire Alarm Verification Certificate (FASVERIFY6) BS 5839-6:2019',
  '20': 'Fire Alarm Servicing & Testing Certificate (FASSERVICE6) BS 5839-6:2019',
  '21': 'Fire Alarm Modification Certificate (FASMOD6) BS 5839-6:2019',
  '22': 'PATFORM',
  '23': 'Transportable Building Periodic Inspection Report (TBPIR) BS 7671:2018+A3:2024',
  '24': 'Solar PV Installation Certificate (SOLARPVEIC) BS 7671:2018+A3:2024',
  '25': 'Solar PV Condition Report (SOLARPVEICR) BS 7671:2018+A3:2024',
  '26': 'EV Charge Point Installation Certificate (EVEIC) BS 7671:2018+A3:2024',
  '27': 'EV Charge Point Condition Report (EVEICR) BS 7671:2018+A3:2024',
  '28': 'Template',
};


export type CertificateType = keyof typeof CERTIFICATE_TYPE_OPTIONS;
export type PhaseType = 'single-phase' | 'three-phase';

// For Google Places Autocomplete - Enhanced for UK addresses
export interface Address {
  description: string;
  placeId: string;
  // UK-specific address components
  streetNumber?: string;
  route?: string; // Street name
  locality?: string; // City/Town
  administrativeAreaLevel2?: string; // County
  postalCode?: string; // UK Postcode
  country?: string;
}

// User-configurable settings
export interface CompanyDetails {
  id?: string; // Optional: UUID from DB
  tradingTitle: string;
  address: string;
  town: string;
  county: string;
  postcode: string;
  telephone: string;
  mobile: string;
  enrolmentNo: string;
  email: string;
  website: string;
  logoUrl: string | null; // base64
}

export interface Engineer {
  id: string; // UUID from DB or temporary for new entries
  name: string;
  position: string;
  signatureUrl: string | null; // base64
}

export interface TestInstrument {
  id: string; // UUID from DB or temporary for new entries
  type: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
}

export interface SupplyCharacteristics {
  systemType?: string;
  nominalVoltage?: string;
  numberOfPhases?: string;
  natureOfSupply?: string;
  supplyProtectiveDevice?: string;
  ratedCurrent?: string;
  earthingArrangement?: string;
  ze?: string;
  ipfc?: string;
}

export interface Observation {
  code: 'C1' | 'C2' | 'C3' | 'FI';
  description: string;
  bs7671ref?: string;
}

export interface Certificate {
  id: string;
  creationDate: string; // Changed from number to string for ISO date format

  // Client & Installation
  clientName: string;
  address: string;

  // Certificate Specifics
  certificateType: CertificateType;
  phaseType: PhaseType;

  // Inspection Data
  breakers: CircuitBreaker[];
  sectionData: Record<string, any>; // Generic store for section data

  // User's Details (pre-populated from settings)
  companyDetails: CompanyDetails | null;
  inspectionEngineer: Engineer | null;
  testInstruments: TestInstrument[];
}

// For Ask Sparky AI Assistant
export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
    timestamp: number;
}

// For the new guided inspection flow
export interface CertificateSection {
    id: string;
    title: string;
    description: string;
    component: 'InteractiveChatSection' | 'BoardInspectorSection' | 'Placeholder';
}