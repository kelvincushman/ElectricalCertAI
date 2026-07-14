import { useState, useEffect } from 'react';
import { 
  calculateR1R2, 
  calculateZs, 
  calculatePFC,
  calculateVoltageDrop,
  isVoltageDropAcceptable,
  getMaxZs,
  isZsCompliant,
  getMinimumCableSize,
  calculateMaxRa,
  getMinimumCPC,
  calculateCorrectedCurrentRating,
  applyDiversity
} from '../utils/electricalCalculations';

interface CalculationInputs {
  // Basic circuit parameters
  cableLength?: number;
  liveConductorSize?: number;
  cpcSize?: number;
  ze?: number;
  deviceType?: string;
  deviceRating?: number;
  loadCurrent?: number;
  nominalVoltage?: number;
  
  // Additional parameters
  rcdRating?: number;
  installationMethod?: string;
  ambientTemp?: number;
  groupingFactor?: number;
  thermalInsulation?: boolean;
  
  // Test results
  measuredR1R2?: number;
  measuredZs?: number;
  
  // Diversity
  circuitType?: string;
  totalLoad?: number;
  numberOfOutlets?: number;
}

interface CalculationResults {
  // Calculated values
  r1r2: number | null;
  zs: number | null;
  pfc: number | null;
  voltageDrop: number | null;
  voltageDropPercentage: number | null;
  maxZs: number | null;
  adjustedMaxZs: number | null;
  minCableSize: number | null;
  minCpcSize: number | null;
  maxRa: number | null;
  correctedCurrentRating: number | null;
  diversifiedLoad: number | null;
  
  // Compliance checks
  zsCompliant: boolean;
  voltageDropCompliant: boolean;
  cableSizeAdequate: boolean;
  cpcSizeAdequate: boolean;
  
  // Messages
  warnings: string[];
  recommendations: string[];
}

export const useElectricalCalculations = (inputs: CalculationInputs): CalculationResults => {
  const [results, setResults] = useState<CalculationResults>({
    r1r2: null,
    zs: null,
    pfc: null,
    voltageDrop: null,
    voltageDropPercentage: null,
    maxZs: null,
    adjustedMaxZs: null,
    minCableSize: null,
    minCpcSize: null,
    maxRa: null,
    correctedCurrentRating: null,
    diversifiedLoad: null,
    zsCompliant: false,
    voltageDropCompliant: false,
    cableSizeAdequate: false,
    cpcSizeAdequate: false,
    warnings: [],
    recommendations: []
  });

  useEffect(() => {
    performCalculations();
  }, [inputs]);

  const performCalculations = () => {
    const warnings: string[] = [];
    const recommendations: string[] = [];
    
    let r1r2: number | null = null;
    let zs: number | null = null;
    let pfc: number | null = null;
    let voltageDrop: number | null = null;
    let voltageDropPercentage: number | null = null;
    let maxZs: number | null = null;
    let adjustedMaxZs: number | null = null;
    let minCableSize: number | null = null;
    let minCpcSize: number | null = null;
    let maxRa: number | null = null;
    let correctedCurrentRating: number | null = null;
    let diversifiedLoad: number | null = null;
    
    // Calculate R1+R2
    if (inputs.measuredR1R2) {
      r1r2 = inputs.measuredR1R2;
    } else if (inputs.cableLength && inputs.liveConductorSize && inputs.cpcSize) {
      r1r2 = calculateR1R2(inputs.cableLength, inputs.liveConductorSize, inputs.cpcSize);
    }
    
    // Calculate Zs
    if (inputs.measuredZs) {
      zs = inputs.measuredZs;
    } else if (inputs.ze !== undefined && r1r2 !== null) {
      zs = calculateZs(inputs.ze, r1r2);
    }
    
    // Calculate PFC
    if (zs !== null && inputs.nominalVoltage) {
      pfc = calculatePFC(inputs.nominalVoltage, zs);
      
      if (pfc < 0.1) {
        warnings.push('PFC is very low - check earth fault loop impedance');
      } else if (pfc > 16) {
        warnings.push('PFC exceeds 16kA - consider protection device breaking capacity');
      }
    }
    
    // Calculate voltage drop
    if (inputs.loadCurrent && inputs.cableLength && inputs.liveConductorSize) {
      voltageDrop = calculateVoltageDrop(
        inputs.loadCurrent,
        inputs.cableLength,
        inputs.liveConductorSize
      );
      
      if (inputs.nominalVoltage) {
        voltageDropPercentage = (voltageDrop / inputs.nominalVoltage) * 100;
      }
    }
    
    // Get max Zs
    if (inputs.deviceType && inputs.deviceRating) {
      maxZs = getMaxZs(inputs.deviceType, inputs.deviceRating);
      if (maxZs) {
        adjustedMaxZs = maxZs * 0.8; // Apply correction factor
      }
    }
    
    // Check Zs compliance
    let zsCompliant = false;
    if (zs !== null && inputs.deviceType && inputs.deviceRating) {
      const compliance = isZsCompliant(zs, inputs.deviceType, inputs.deviceRating);
      zsCompliant = compliance.compliant;
      
      if (!zsCompliant) {
        warnings.push(`Zs value (${zs.toFixed(3)}Ω) exceeds maximum permitted value`);
        recommendations.push('Consider using a lower rated protective device or reducing circuit length');
      }
    }
    
    // Check voltage drop compliance
    let voltageDropCompliant = false;
    if (voltageDrop !== null && inputs.nominalVoltage) {
      voltageDropCompliant = isVoltageDropAcceptable(voltageDrop, inputs.nominalVoltage);
      
      if (!voltageDropCompliant) {
        warnings.push(`Voltage drop (${voltageDropPercentage?.toFixed(1)}%) exceeds 3% limit`);
        recommendations.push('Consider increasing cable size or reducing circuit length');
      }
    }
    
    // Calculate minimum cable size
    if (inputs.loadCurrent && inputs.installationMethod) {
      const minCable = getMinimumCableSize(
        inputs.loadCurrent,
        inputs.installationMethod,
        inputs.ambientTemp || 30,
        inputs.groupingFactor || 1
      );
      
      if (minCable) {
        minCableSize = minCable.size;
      }
    }
    
    // Check cable size adequacy
    let cableSizeAdequate = false;
    if (minCableSize !== null && inputs.liveConductorSize) {
      cableSizeAdequate = inputs.liveConductorSize >= minCableSize;
      
      if (!cableSizeAdequate) {
        warnings.push(`Cable size (${inputs.liveConductorSize}mm²) is undersized for load`);
        recommendations.push(`Minimum cable size required: ${minCableSize}mm²`);
      }
    }
    
    // Calculate minimum CPC size
    if (inputs.liveConductorSize) {
      minCpcSize = getMinimumCPC(inputs.liveConductorSize);
    }
    
    // Check CPC size adequacy
    let cpcSizeAdequate = false;
    if (minCpcSize !== null && inputs.cpcSize) {
      cpcSizeAdequate = inputs.cpcSize >= minCpcSize;
      
      if (!cpcSizeAdequate) {
        warnings.push(`CPC size (${inputs.cpcSize}mm²) is undersized`);
        recommendations.push(`Minimum CPC size required: ${minCpcSize}mm²`);
      }
    }
    
    // Calculate max Ra for RCD
    if (inputs.rcdRating) {
      maxRa = calculateMaxRa(inputs.rcdRating / 1000); // Convert mA to A
    }
    
    // Calculate corrected current rating
    if (inputs.liveConductorSize && inputs.installationMethod) {
      // Get base rating from installation method
      const baseRating = inputs.liveConductorSize === 1.5 ? 14.5 :
                        inputs.liveConductorSize === 2.5 ? 20 :
                        inputs.liveConductorSize === 4 ? 27 :
                        inputs.liveConductorSize === 6 ? 35 :
                        inputs.liveConductorSize === 10 ? 48 : 0;
      
      if (baseRating > 0) {
        correctedCurrentRating = calculateCorrectedCurrentRating(
          baseRating,
          inputs.ambientTemp || 30,
          inputs.groupingFactor || 1,
          inputs.thermalInsulation || false
        );
      }
    }
    
    // Apply diversity if applicable
    if (inputs.circuitType && inputs.totalLoad) {
      diversifiedLoad = applyDiversity(
        inputs.circuitType,
        inputs.totalLoad,
        inputs.numberOfOutlets
      );
    }
    
    // Additional recommendations
    if (pfc !== null && pfc < 0.5) {
      recommendations.push('Consider improving earthing arrangements');
    }
    
    if (inputs.ambientTemp && inputs.ambientTemp > 30) {
      recommendations.push(`Ambient temperature (${inputs.ambientTemp}°C) requires derating factors`);
    }
    
    setResults({
      r1r2,
      zs,
      pfc,
      voltageDrop,
      voltageDropPercentage,
      maxZs,
      adjustedMaxZs,
      minCableSize,
      minCpcSize,
      maxRa,
      correctedCurrentRating,
      diversifiedLoad,
      zsCompliant,
      voltageDropCompliant,
      cableSizeAdequate,
      cpcSizeAdequate,
      warnings,
      recommendations
    });
  };

  return results;
};