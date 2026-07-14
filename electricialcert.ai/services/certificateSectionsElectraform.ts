import type { CertificateType, CertificateSection } from '../types';

// Define sections for EICR certificate with Electraform layout
const EICR_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'installationDetails',
    title: 'Installation Details',
    description: 'Define the installation details and characteristics',
    component: 'InstallationDetailsElectraform',
  },
  {
    id: 'supplyCharacteristics',
    title: 'Supply Characteristics & Earthing Arrangements',
    description: 'Define the earthing and supply system details',
    component: 'SupplyCharacteristicsSection',
  },
  {
    id: 'inspectionSchedule',
    title: 'Schedule of Inspections',
    description: 'Complete the visual inspection checklist',
    component: 'InspectionScheduleSection',
  },
  {
    id: 'testResults',
    title: 'Schedule of Test Results',
    description: 'Record circuit details and test results',
    component: 'CircuitTestResultsSection',
  },
  {
    id: 'observations',
    title: 'Observations & Recommendations',
    description: 'Note any codes (C1, C2, C3, FI, N/A, N/V, X)',
    component: 'EICRObservationsElectraform',
  },
  {
    id: 'summary',
    title: 'Summary & Declaration',
    description: 'Review the report and complete the declaration',
    component: 'DeclarationSection',
  },
];

// Define sections for EIC certificate
const EIC_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'installationDetails',
    title: 'Installation Details',
    description: 'Define the installation details',
    component: 'InstallationDetailsElectraform',
  },
  {
    id: 'designerDetails',
    title: 'Designer Details',
    description: 'Enter designer information',
    component: 'DesignerDetailsSection',
  },
  {
    id: 'supplyCharacteristics',
    title: 'Supply Characteristics & Earthing Arrangements',
    description: 'Define the earthing and supply system details',
    component: 'SupplyCharacteristicsSection',
  },
  {
    id: 'circuitDetails',
    title: 'Circuit Details',
    description: 'Enter details for each circuit',
    component: 'CircuitDetailsAdvanced',
  },
  {
    id: 'testResults',
    title: 'Test Results',
    description: 'Record test results for the installation',
    component: 'TestResultsSection',
  },
  {
    id: 'declaration',
    title: 'Declaration & Signatures',
    description: 'Complete declarations and signatures',
    component: 'DeclarationSection',
  },
];

// Define sections for Minor Works certificate
const MW_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'installationDetails',
    title: 'Installation Details',
    description: 'Define the installation details',
    component: 'InstallationDetailsElectraform',
  },
  {
    id: 'workDetails',
    title: 'Details of Work',
    description: 'Describe the minor works carried out',
    component: 'MinorWorksDetailsSection',
  },
  {
    id: 'circuitDetails',
    title: 'Circuit Details',
    description: 'Details of the modified circuit',
    component: 'CircuitDetailsSection',
  },
  {
    id: 'testResults',
    title: 'Test Results',
    description: 'Record test results',
    component: 'TestResultsSection',
  },
  {
    id: 'declaration',
    title: 'Declaration',
    description: 'Complete the declaration',
    component: 'DeclarationSection',
  },
];

// Define sections for PAT Testing certificate
const PAT_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'siteDetails',
    title: 'Site Details',
    description: 'Enter site location details',
    component: 'SiteDetailsSection',
  },
  {
    id: 'applianceList',
    title: 'Appliance List',
    description: 'List and test appliances',
    component: 'PATApplianceList',
  },
  {
    id: 'summary',
    title: 'Summary & Sign-off',
    description: 'Review and sign the report',
    component: 'PATSummarySection',
  },
];

// Define sections for Emergency Lighting certificate
const EL_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'installationDetails',
    title: 'Installation Details',
    description: 'Define the installation details',
    component: 'InstallationDetailsElectraform',
  },
  {
    id: 'systemDetails',
    title: 'System Details',
    description: 'Emergency lighting system details',
    component: 'EmergencyLightingSystemSection',
  },
  {
    id: 'luminaires',
    title: 'Luminaire Schedule',
    description: 'List and test emergency luminaires',
    component: 'LuminaireScheduleSection',
  },
  {
    id: 'testResults',
    title: 'Test Results',
    description: 'Duration and functional test results',
    component: 'EmergencyLightingTestResults',
  },
  {
    id: 'declaration',
    title: 'Declaration',
    description: 'Complete the declaration',
    component: 'DeclarationSection',
  },
];

// Define sections for Fire Alarm certificate
const FA_SECTIONS: CertificateSection[] = [
  {
    id: 'clientDetails',
    title: 'Client Details',
    description: 'Enter client information',
    component: 'ClientDetailsSection',
  },
  {
    id: 'installationDetails',
    title: 'Installation Details',
    description: 'Define the installation details',
    component: 'InstallationDetailsElectraform',
  },
  {
    id: 'systemDetails',
    title: 'System Details',
    description: 'Fire alarm system configuration',
    component: 'FireAlarmSystemSection',
  },
  {
    id: 'zoneDetails',
    title: 'Zone Details',
    description: 'Define zones and devices',
    component: 'FireAlarmZoneSection',
  },
  {
    id: 'testResults',
    title: 'Test Results',
    description: 'System test results',
    component: 'FireAlarmTestResults',
  },
  {
    id: 'declaration',
    title: 'Declaration',
    description: 'Complete the declaration',
    component: 'DeclarationSection',
  },
];

// Main function to get sections based on certificate type
export const getSectionsForCertificate = (type: CertificateType): CertificateSection[] => {
  switch (type) {
    case 'EICR':
      return EICR_SECTIONS;
    case 'EIC':
      return EIC_SECTIONS;
    case 'MW':
    case 'MEIWC':
      return MW_SECTIONS;
    case 'PAT':
      return PAT_SECTIONS;
    case 'EL_SMALL':
    case 'EL_LARGE':
      return EL_SECTIONS;
    case 'FA_COMM':
    case 'FA_SERVICE':
      return FA_SECTIONS;
    default:
      // Return EICR as default
      return EICR_SECTIONS;
  }
};

// Helper function to get section by ID
export const getSectionById = (type: CertificateType, sectionId: string): CertificateSection | undefined => {
  const sections = getSectionsForCertificate(type);
  return sections.find(section => section.id === sectionId);
};

// Helper function to get section index
export const getSectionIndex = (type: CertificateType, sectionId: string): number => {
  const sections = getSectionsForCertificate(type);
  return sections.findIndex(section => section.id === sectionId);
};

// Helper function to get next section
export const getNextSection = (type: CertificateType, currentSectionId: string): CertificateSection | null => {
  const sections = getSectionsForCertificate(type);
  const currentIndex = getSectionIndex(type, currentSectionId);
  
  if (currentIndex >= 0 && currentIndex < sections.length - 1) {
    return sections[currentIndex + 1];
  }
  
  return null;
};

// Helper function to get previous section
export const getPreviousSection = (type: CertificateType, currentSectionId: string): CertificateSection | null => {
  const sections = getSectionsForCertificate(type);
  const currentIndex = getSectionIndex(type, currentSectionId);
  
  if (currentIndex > 0) {
    return sections[currentIndex - 1];
  }
  
  return null;
};

// Helper function to check if section is the last one
export const isLastSection = (type: CertificateType, sectionId: string): boolean => {
  const sections = getSectionsForCertificate(type);
  const index = getSectionIndex(type, sectionId);
  return index === sections.length - 1;
};

// Helper function to check if section is the first one
export const isFirstSection = (type: CertificateType, sectionId: string): boolean => {
  const index = getSectionIndex(type, sectionId);
  return index === 0;
};