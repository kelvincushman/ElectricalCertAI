
import type { CertificateType, CertificateSection } from '../types';

// This function defines the structure of the inspection process based on the certificate type.
// For this example, we'll use a single structure for all types, but this can be expanded
// to provide unique steps for EICR, EIC, Minor Works, etc.

export const getSectionsForCertificate = (type: CertificateType): CertificateSection[] => {
  // In a real-world scenario, you would have different section arrays based on the certificate 'type'.
  // For example, an EICR has a different structure from a Minor Works certificate.
  switch (type) {
    // case '3': // EICR
    //   return EICR_SECTIONS;
    // case '4': // MEIWC
    //   return MEIWC_SECTIONS;
    default:
      // Return a comprehensive default structure for demonstration.
      return [
        {
          id: 'supplyCharacteristics',
          title: 'Supply Characteristics',
          description: 'Define the earthing and supply system details.',
          component: 'InteractiveChatSection',
        },
        {
          id: 'inspectionSchedule',
          title: 'Schedule of Inspections',
          description: 'Complete the visual inspection checklist.',
          component: 'Placeholder', // Future: A checklist component
        },
        {
          id: 'testResults',
          title: 'Schedule of Test Results',
          description: 'Inspect the board and record circuit details.',
          component: 'BoardInspectorSection',
        },
        {
          id: 'observations',
          title: 'Observations & Recommendations',
          description: 'Note any codes (C1, C2, C3, FI).',
          component: 'InteractiveChatSection',
        },
        {
          id: 'summary',
          title: 'Summary & Sign-off',
          description: 'Review the report and complete the declaration.',
          component: 'Placeholder', // Future: A summary and signature component
        },
      ];
  }
};
