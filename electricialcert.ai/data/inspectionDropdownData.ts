import { eicrInspectionSections, ObservationItem } from './eicrObservations';

export const inspectionSections = [
  { value: "", text: " " },
  ...eicrInspectionSections.map(section => ({
    value: section.number,
    text: section.title
  })),
  { value: "-", text: "-" },
];

// Dynamic mapping of all 782 observation items from eicrObservations.ts
const inspectionItemsMap: Record<string, Array<{value: string, text: string}>> = {};

// Initialize the map with all observation items grouped by section
eicrInspectionSections.forEach(section => {
  inspectionItemsMap[section.number] = [
    { value: "", text: "" }, // Empty option first
    ...section.items.map(item => ({
      value: item.id,
      text: `${item.description} (${item.category})`
    }))
  ];
});

export function getInspectionItems(sectionId: string): Array<{value: string, text: string}> {
  return inspectionItemsMap[sectionId] || [];
}

// Helper function to get observation details by ID
export function getObservationById(observationId: string): ObservationItem | undefined {
  for (const section of eicrInspectionSections) {
    const item = section.items.find(item => item.id === observationId);
    if (item) return item;
  }
  return undefined;
}

// Helper function to suggest observation code based on text
export function suggestObservationCode(text: string): 'C1' | 'C2' | 'C3' | 'FI' | 'NOTE' | null {
  if (!text) return null;
  const lowerText = text.toLowerCase();
  
  // C1 - Danger present
  if (lowerText.includes('danger') || lowerText.includes('immediate') || 
      lowerText.includes('exposed live') || lowerText.includes('shock risk')) {
    return 'C1';
  }
  
  // C2 - Potentially dangerous
  if (lowerText.includes('potentially') || lowerText.includes('deteriorated') || 
      lowerText.includes('damaged') || lowerText.includes('inadequate')) {
    return 'C2';
  }
  
  // C3 - Improvement recommended
  if (lowerText.includes('improvement') || lowerText.includes('recommend') || 
      lowerText.includes('upgrade') || lowerText.includes('consider')) {
    return 'C3';
  }
  
  // FI - Further investigation
  if (lowerText.includes('investigation') || lowerText.includes('unable to') || 
      lowerText.includes('could not') || lowerText.includes('access')) {
    return 'FI';
  }
  
  return null;
}