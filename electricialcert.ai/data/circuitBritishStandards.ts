export const circuitBritishStandards = {
  boards: [
    '61439-3',
    '60439-3',
    '60947-2',
    '60898',
    '61009',
    '3036',
    '1361',
    '88-3'
  ],
  circuits: [
    // Modern MCB Standards
    '60898-B',
    '60898-C',
    '60898-D',
    
    // Modern RCBO Standards
    '61009-B',
    '61009-C',
    '61009-D',
    
    // AFDD Standards
    '62606-B',
    '62606-C',
    '62606-D',
    '62423-B',
    '62423-F',
    
    // Selective RCBO
    '61009-B (S)',
    '61009-C (S)',
    '61009-D (S)',
    
    // RCD Standards
    '61008',
    '61008-A',
    '61008-AC',
    '61008-B',
    '61008(S)',
    
    // MCB Variants
    '60898-1',
    '60898-2',
    '60898-3',
    
    // MCB+RCD Combinations
    '60898-B/61008',
    '60898-C/61008',
    '60898-D/61008',
    
    // SPD Standards
    '61643-11 SPD',
    '62305-SPD',
    
    // AFDD Additional
    '62606-AFDD',
    '62606',
    
    // Fuse Standards
    '3871-1',
    '3871-2',
    '3871-3',
    '3871-4',
    
    // Cartridge Fuses
    '1361-I',
    '1361-II',
    '1362',
    
    // Various Fuse Standards
    '3036',
    '88',
    '88-2',
    '88-3',
    '88-5',
    '5419',
    
    // Circuit Breaker Standards
    '60947-2',
    '60947-2(B)',
    '60947-2(C)',
    '60947-2(D)',
    
    // Contactor Standards
    'IEC 60947-4-1',
    '4752',
    
    // Switchgear Standards
    '60439-3',
    '61439-3',
    
    // RCD Standards
    '4293',
    '4293(S)',
    
    // RCD+Fuse combinations
    '4293/3871',
    '61008/3871',
    
    // Switch Standards
    '60947-3',
    
    // Industrial Standards
    'MCCB',
    'ACB',
    
    // Special Categories
    'UNKNOWN',
    'LIM',
    'N/V',
    '-',
    
    // Additional Standards
    '60269',
    '60898(B)',
    '60898(C)',
    '60898(D)',
    'IEC 61643-11',
    '5486'
  ],
  
  // Voltage options
  voltages: ['110', '230', '240', '400', '415', '440', '500', '660', '690', '1000'],
  
  // Current ratings
  currentRatings: ['0.5', '1', '2', '3', '4', '5', '6', '10', '13', '16', '20', '25', '32', '40', '50', '63', '80', '100', '125'],
  
  // Short circuit capacities (kA)
  shortCircuitCapacities: Array.from({length: 100}, (_, i) => (i + 1).toString()),
  
  // Cable sizes (mm²)
  cableSizes: ['0.5', '0.75', '1', '1.5', '2.5', '4', '6', '10', '16', '25', '35', '50', '70', '95', '120', '150', '185', '240', '300'],
  
  // RCD ratings (mA)
  rcdRatings: ['10', '30', '100', '300', '500', '1000', 'N/A', '-'],
  
  // RCD types
  rcdTypes: ['AC', 'A', 'B', 'F', '-'],
  
  // Number of ways options
  numberOfWays: [4, 6, 8, 10, 12, 16, 18, 24, 36, 48],
  
  // Wiring types
  wiringTypes: ['A', 'B', 'C', 'D', 'E', 'F', 'G', '100', '101', '102', '103', 'LIM', '-'],
  
  // Number of points
  numberOfPoints: [
    '-', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'O',
    'B/C', 'B/D', 'B/E', 'B/F', 'B/G', 'C/D', 'C/E', 'C/F', 'C/G', 'A/H'
  ],
  
  // Circuit lengths (m)
  circuitLengths: ['0.05', '0.2', '0.3', '0.4', '0.8', '1', '5', '-']
};