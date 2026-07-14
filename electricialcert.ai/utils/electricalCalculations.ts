// BS 7671 Electrical Calculations

// Maximum Zs values for different protective devices (at 70°C)
export const maxZsValues = {
  // Type B MCBs
  typeB: {
    6: 7.28,
    10: 4.37,
    16: 2.73,
    20: 2.19,
    25: 1.75,
    32: 1.37,
    40: 1.09,
    50: 0.87,
    63: 0.69,
    80: 0.55,
    100: 0.44,
    125: 0.35
  },
  // Type C MCBs
  typeC: {
    6: 3.64,
    10: 2.19,
    16: 1.37,
    20: 1.09,
    25: 0.87,
    32: 0.68,
    40: 0.55,
    50: 0.44,
    63: 0.35,
    80: 0.27,
    100: 0.22,
    125: 0.17
  },
  // Type D MCBs
  typeD: {
    6: 1.82,
    10: 1.09,
    16: 0.68,
    20: 0.55,
    25: 0.44,
    32: 0.34,
    40: 0.27,
    50: 0.22,
    63: 0.17,
    80: 0.14,
    100: 0.11,
    125: 0.09
  },
  // BS 3036 Fuses
  bs3036: {
    5: 9.58,
    15: 2.55,
    20: 1.77,
    30: 1.09,
    45: 0.60
  },
  // BS 88 Fuses
  bs88: {
    6: 8.89,
    10: 5.00,
    16: 2.97,
    20: 2.30,
    25: 1.77,
    32: 1.35,
    40: 1.04,
    50: 0.82,
    63: 0.62,
    80: 0.47,
    100: 0.36,
    125: 0.28
  },
  // BS 1361 Fuses
  bs1361: {
    5: 10.9,
    15: 3.20,
    20: 2.18,
    30: 1.35,
    45: 0.82,
    60: 0.56,
    80: 0.38,
    100: 0.28
  }
};

// Calculate maximum Zs value based on device type and rating
export function getMaxZs(deviceType: string, rating: number): number | null {
  const type = deviceType.toLowerCase();
  
  if (type.includes('type b') || type.includes('mcb b')) {
    return maxZsValues.typeB[rating] || null;
  }
  if (type.includes('type c') || type.includes('mcb c')) {
    return maxZsValues.typeC[rating] || null;
  }
  if (type.includes('type d') || type.includes('mcb d')) {
    return maxZsValues.typeD[rating] || null;
  }
  if (type.includes('bs3036') || type.includes('rewirable')) {
    return maxZsValues.bs3036[rating] || null;
  }
  if (type.includes('bs88') || type.includes('hrc')) {
    return maxZsValues.bs88[rating] || null;
  }
  if (type.includes('bs1361')) {
    return maxZsValues.bs1361[rating] || null;
  }
  
  return null;
}

// Calculate R1+R2 based on cable length and size
export function calculateR1R2(
  cableLength: number, 
  liveSize: number, 
  cpcSize: number,
  temperature: number = 70
): number {
  // Resistance values at 20°C (mΩ/m)
  const resistanceAt20 = {
    1.0: 18.1,
    1.5: 12.1,
    2.5: 7.41,
    4.0: 4.61,
    6.0: 3.08,
    10.0: 1.83,
    16.0: 1.15,
    25.0: 0.727,
    35.0: 0.524,
    50.0: 0.387,
    70.0: 0.268,
    95.0: 0.193,
    120.0: 0.153
  };
  
  // Temperature correction factor
  const tempFactor = 1 + (0.004 * (temperature - 20));
  
  const r1 = (resistanceAt20[liveSize] || 0) * tempFactor;
  const r2 = (resistanceAt20[cpcSize] || 0) * tempFactor;
  
  return ((r1 + r2) * cableLength) / 1000; // Convert to Ω
}

// Calculate Zs from Ze and R1+R2
export function calculateZs(ze: number, r1r2: number): number {
  return ze + r1r2;
}

// Calculate prospective fault current
export function calculatePFC(voltage: number, zs: number): number {
  // I = V / Zs
  // For single phase: I = 230 / Zs
  // Result in kA
  return (voltage / zs) / 1000;
}

// Calculate minimum CPC size based on live conductor
export function getMinimumCPC(liveConductorSize: number): number {
  if (liveConductorSize <= 16) {
    return liveConductorSize;
  } else if (liveConductorSize <= 35) {
    return 16;
  } else {
    return liveConductorSize / 2;
  }
}

// Calculate voltage drop
export function calculateVoltageDrop(
  current: number,
  cableLength: number,
  cableSize: number,
  voltageDropFactor: number = 44 // mV/A/m for 70°C
): number {
  // Voltage drop factors at 70°C (mV/A/m)
  const vdFactors = {
    1.0: 44,
    1.5: 29,
    2.5: 18,
    4.0: 11,
    6.0: 7.3,
    10.0: 4.4,
    16.0: 2.8,
    25.0: 1.75,
    35.0: 1.25,
    50.0: 0.93,
    70.0: 0.63,
    95.0: 0.46,
    120.0: 0.36
  };
  
  const factor = vdFactors[cableSize] || voltageDropFactor;
  return (current * cableLength * factor) / 1000; // Convert to V
}

// Check if voltage drop is within limits
export function isVoltageDropAcceptable(
  voltageDrop: number,
  nominalVoltage: number,
  isPublicSupply: boolean = true
): boolean {
  const maxPercentage = isPublicSupply ? 3 : 5; // 3% for public, 5% for private
  const maxDrop = (nominalVoltage * maxPercentage) / 100;
  return voltageDrop <= maxDrop;
}

// Calculate disconnection time compliance
export function getRequiredDisconnectionTime(
  circuitType: string,
  voltage: number
): number {
  // BS 7671 Table 41.1
  if (voltage <= 50) {
    return circuitType === 'distribution' ? 5 : 0.4;
  } else if (voltage <= 120) {
    return circuitType === 'distribution' ? 5 : 0.4;
  } else if (voltage <= 230) {
    return circuitType === 'distribution' ? 5 : 0.4;
  } else if (voltage <= 400) {
    return circuitType === 'distribution' ? 5 : 0.2;
  } else {
    return circuitType === 'distribution' ? 5 : 0.1;
  }
}

// Check if Zs value is compliant
export function isZsCompliant(
  measuredZs: number,
  deviceType: string,
  rating: number,
  temperature: number = 70
): { compliant: boolean; maxZs: number | null; margin: number | null } {
  const maxZs = getMaxZs(deviceType, rating);
  
  if (!maxZs) {
    return { compliant: false, maxZs: null, margin: null };
  }
  
  // Apply 0.8 factor for measured values (Rule of thumb)
  const adjustedMaxZs = maxZs * 0.8;
  const compliant = measuredZs <= adjustedMaxZs;
  const margin = adjustedMaxZs - measuredZs;
  
  return { compliant, maxZs: adjustedMaxZs, margin };
}

// Calculate cable current rating with correction factors
export function calculateCorrectedCurrentRating(
  baseRating: number,
  ambientTemp: number = 30,
  groupingFactor: number = 1,
  thermalInsulation: boolean = false
): number {
  // Ambient temperature correction factors (Ca)
  const tempCorrection = ambientTemp <= 30 ? 1 : 
                        ambientTemp <= 35 ? 0.94 :
                        ambientTemp <= 40 ? 0.87 :
                        ambientTemp <= 45 ? 0.79 :
                        ambientTemp <= 50 ? 0.71 : 0.61;
  
  // Thermal insulation correction (Ci)
  const insulationCorrection = thermalInsulation ? 0.5 : 1;
  
  return baseRating * tempCorrection * groupingFactor * insulationCorrection;
}

// Calculate minimum cable size for given load
export function getMinimumCableSize(
  designCurrent: number,
  installationMethod: string,
  ambientTemp: number = 30,
  groupingFactor: number = 1
): { size: number; rating: number } | null {
  // Current ratings for common installation methods (70°C thermoplastic)
  const ratings = {
    'clipped': {
      1.0: 11,
      1.5: 14.5,
      2.5: 20,
      4.0: 27,
      6.0: 35,
      10.0: 48,
      16.0: 63,
      25.0: 82,
      35.0: 101,
      50.0: 125
    },
    'enclosed': {
      1.0: 10.5,
      1.5: 13.5,
      2.5: 18,
      4.0: 24,
      6.0: 31,
      10.0: 42,
      16.0: 54,
      25.0: 70,
      35.0: 86,
      50.0: 103
    }
  };
  
  const methodRatings = installationMethod.includes('enclosed') ? 
    ratings.enclosed : ratings.clipped;
  
  for (const [size, baseRating] of Object.entries(methodRatings)) {
    const correctedRating = calculateCorrectedCurrentRating(
      baseRating, 
      ambientTemp, 
      groupingFactor
    );
    
    if (correctedRating >= designCurrent) {
      return { size: parseFloat(size), rating: correctedRating };
    }
  }
  
  return null;
}

// RCD testing calculations
export function calculateRCDTestCurrent(ratedCurrent: number, testMultiple: number): number {
  return ratedCurrent * testMultiple;
}

export function isRCDTimeCompliant(
  measuredTime: number,
  ratedCurrent: number,
  testMultiple: number
): boolean {
  // BS 7671 requirements
  if (testMultiple === 1) {
    return measuredTime <= 300; // 300ms for 1x
  } else if (testMultiple === 5) {
    return measuredTime <= 40; // 40ms for 5x
  }
  return false;
}

// Earth electrode resistance calculations
export function calculateMaxRa(rcdRating: number): number {
  // Ra ≤ 50V / IΔn
  return 50 / rcdRating;
}

// Diversity calculations
export function applyDiversity(
  circuitType: string,
  totalLoad: number,
  numberOfOutlets?: number
): number {
  // Based on BS 7671 diversity guidelines
  switch (circuitType) {
    case 'lighting':
      return totalLoad * 0.66; // 66% of total
    
    case 'heating':
      return totalLoad; // 100% - no diversity
    
    case 'sockets':
      if (!numberOfOutlets) return totalLoad;
      // 100% of largest + 40% of remainder
      const largestSocket = 32; // Assume 32A max
      const remainder = totalLoad - largestSocket;
      return largestSocket + (remainder * 0.4);
    
    case 'cooker':
      // First 10A + 30% of remainder + 5A for socket
      return 10 + ((totalLoad - 10) * 0.3) + 5;
    
    case 'instantaneous_water_heater':
      return totalLoad; // 100% - no diversity
    
    case 'storage_water_heater':
      return totalLoad; // 100% - no diversity
    
    default:
      return totalLoad;
  }
}