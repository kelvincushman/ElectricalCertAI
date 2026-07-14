/**
 * Voice Field Mapping Service
 * Maps voice commands to certificate field updates
 * Handles natural language parsing and field identification
 */

export interface FieldIdentifier {
  fieldName: string;
  fieldType: 'text' | 'number' | 'boolean' | 'select';
  displayName: string;
  path: string;
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface VoiceCommand {
  utterance: string;
  parsedIntent: {
    action: 'update' | 'clear' | 'navigate' | 'undo';
    target: {
      fieldName?: string;
      circuitNumber?: number;
      boardName?: string;
      section?: string;
    };
    value?: string | number;
  };
  timestamp: Date;
  confidence: number;
}

export interface MappingContext {
  activeCertificateId?: string;
  activeCircuitPosition?: number;
  activeBoardId?: string;
  currentSection?: string;
  lastUpdatedField?: {
    certificateId: string;
    fieldPath: string;
    fieldType: string;
    currentValue: any;
  };
}

export class VoiceFieldMappingService {
  private context: MappingContext = {};
  private fieldMappings: Record<string, FieldIdentifier[]> = {};

  constructor() {
    this.initializeFieldMappings();
  }

  /**
   * Initialize field mappings for different certificate types
   */
  private initializeFieldMappings(): void {
    // EICR Field Mappings
    this.fieldMappings['EICR'] = [
      { fieldName: 'supply_zones', fieldType: 'text', displayName: 'Supply Zones', path: 'supply_zones' },
      { fieldName: 'earthing_arrangement', fieldType: 'select', displayName: 'Earthing Arrangement', path: 'earthing_arrangement' },
      { fieldName: 'protective_conductors', fieldType: 'text', displayName: 'Protective Conductors', path: 'protective_conductors' },
      { fieldName: 'main_protective_device', fieldType: 'text', displayName: 'Main Protective Device', path: 'main_protective_device' },
      { fieldName: 'nominal_supply_voltage', fieldType: 'text', displayName: 'Nominal Supply Voltage', path: 'nominal_supply_voltage' },
      { fieldName: 'frequency', fieldType: 'text', displayName: 'Frequency', path: 'frequency' },
      { fieldName: 'residual_current_device', fieldType: 'select', displayName: 'Residual Current Device', path: 'residual_current_device' },
      { fieldName: 'circuit_protection', fieldType: 'select', displayName: 'Circuit Protection', path: 'circuit_protection' },
      { fieldName: 'number_points', fieldType: 'number', displayName: 'Number of Points', path: 'number_points', validation: { min: 0 } },
      { fieldName: 'earth_electrode_bonding', fieldType: 'text', displayName: 'Earth Electrode Bonding', path: 'earth_electrode_bonding' },
      { fieldName: 'remarks', fieldType: 'text', displayName: 'Remarks', path: 'remarks' },
      { fieldName: 'reason_for_issue', fieldType: 'text', displayName: 'Reason for Issue', path: 'reason_for_issue' },
      { fieldName: 'intended_tenancy', fieldType: 'text', displayName: 'Intended Tenancy', path: 'intended_tenancy' },
      { fieldName: 'zdbbs', fieldType: 'text', displayName: 'Zdbbs', path: 'zdbbs' },
      { fieldName: 'circuit_designation', fieldType: 'text', displayName: 'Circuit Designation', path: 'circuit_designation' },
      { fieldName: 'circuit_description', fieldType: 'text', displayName: 'Circuit Description', path: 'circuit_description' },
      { fieldName: 'protective_device', fieldType: 'text', displayName: 'Protective Device', path: 'protective_device' },
      { fieldName: 'rating', fieldType: 'number', displayName: 'Rating', path: 'rating', validation: { min: 0 } },
      { fieldName: 'r1_r2', fieldType: 'number', displayName: 'R1+R2', path: 'r1_r2', validation: { min: 0 } },
      { fieldName: 'r2_condition', fieldType: 'text', displayName: 'R2 Condition', path: 'r2_condition' },
      { fieldName: 'r1_r2_condition', fieldType: 'text', displayName: 'R1+R2 Condition', path: 'r1_r2_condition' },
      { fieldName: 'rn_condition', fieldType: 'text', displayName: 'Rn Condition', path: 'rn_condition' },
      { fieldName: 're_condition', fieldType: 'text', displayName: 'Re Condition', path: 're_condition' },
      { fieldName: 'zs_condition', fieldType: 'text', displayName: 'Zs Condition', path: 'zs_condition' },
      { fieldName: 'ze_condition', fieldType: 'text', displayName: 'Ze Condition', path: 'ze_condition' },
      { fieldName: 'r2', fieldType: 'number', displayName: 'R2', path: 'r2', validation: { min: 0 } },
    ];

    // EIC Field Mappings
    this.fieldMappings['EIC'] = [
      { fieldName: 'circuit_designation', fieldType: 'text', displayName: 'Circuit Designation', path: 'circuit_designation' },
      { fieldName: 'circuit_description', fieldType: 'text', displayName: 'Circuit Description', path: 'circuit_description' },
      { fieldName: 'protective_device', fieldType: 'text', displayName: 'Protective Device', path: 'protective_device' },
      { fieldName: 'rating', fieldType: 'number', displayName: 'Rating', path: 'rating', validation: { min: 0 } },
      { fieldName: 'wire_size', fieldType: 'text', displayName: 'Wire Size', path: 'wire_size' },
      { fieldName: 'cpc_size', fieldType: 'text', displayName: 'CPC Size', path: 'cpc_size' },
      { fieldName: 'r1_r2', fieldType: 'number', displayName: 'R1+R2', path: 'r1_r2', validation: { min: 0 } },
      { fieldName: 'zs', fieldType: 'number', displayName: 'Zs', path: 'zs', validation: { min: 0 } },
      { fieldName: 'insulation_resistance_l_e', fieldType: 'number', displayName: 'Insulation Resistance L-E', path: 'insulation_resistance_l_e', validation: { min: 0 } },
      { fieldName: 'insulation_resistance_n_e', fieldType: 'number', displayName: 'Insulation Resistance N-E', path: 'insulation_resistance_n_e', validation: { min: 0 } },
      { fieldName: 'polarity', fieldType: 'text', displayName: 'Polarity', path: 'polarity' },
      { fieldName: 'rcd_time', fieldType: 'text', displayName: 'RCD Time', path: 'rcd_time' },
      { fieldName: 'remarks', fieldType: 'text', displayName: 'Remarks', path: 'remarks' },
    ];

    // MWC Field Mappings
    this.fieldMappings['MWC'] = [
      { fieldName: 'circuit_designation', fieldType: 'text', displayName: 'Circuit Designation', path: 'circuit_designation' },
      { fieldName: 'circuit_description', fieldType: 'text', displayName: 'Circuit Description', path: 'circuit_description' },
      { fieldName: 'protective_device', fieldType: 'text', displayName: 'Protective Device', path: 'protective_device' },
      { fieldName: 'rating', fieldType: 'number', displayName: 'Rating', path: 'rating', validation: { min: 0 } },
      { fieldName: 'wire_size', fieldType: 'text', displayName: 'Wire Size', path: 'wire_size' },
      { fieldName: 'r1_r2', fieldType: 'number', displayName: 'R1+R2', path: 'r1_r2', validation: { min: 0 } },
      { fieldName: 'insulation_resistance_l_e', fieldType: 'number', displayName: 'Insulation Resistance L-E', path: 'insulation_resistance_l_e', validation: { min: 0 } },
      { fieldName: 'polarity', fieldType: 'text', displayName: 'Polarity', path: 'polarity' },
      { fieldName: 'remarks', fieldType: 'text', displayName: 'Remarks', path: 'remarks' },
    ];
  }

  /**
   * Set current context for field mapping
   */
  setContext(context: Partial<MappingContext>): void {
    this.context = { ...this.context, ...context };
  }

  /**
   * Get current context
   */
  getContext(): MappingContext {
    return { ...this.context };
  }

  /**
   * Clear context
   */
  clearContext(): void {
    this.context = {};
  }

  /**
   * Parse voice command into structured format
   */
  parseVoiceCommand(utterance: string): VoiceCommand {
    const utterance_lower = utterance.toLowerCase();
    const parsedCommand = this.parseCommandStructure(utterance_lower);

    // Calculate confidence based on parsing success
    const confidence = this.calculateConfidence(parsedCommand, utterance);

    return {
      utterance: utterance_lower,
      parsedIntent: parsedCommand,
      timestamp: new Date(),
      confidence
    };
  }

  /**
   * Parse command structure from utterance
   */
  private parseCommandStructure(utterance: string): VoiceCommand['parsedIntent'] {
    // Check for navigation commands
    if (this.isNavigationCommand(utterance)) {
      return this.parseNavigationCommand(utterance);
    }

    // Check for clear commands
    if (this.isClearCommand(utterance)) {
      return this.parseClearCommand(utterance);
    }

    // Check for update commands
    if (this.isUpdateCommand(utterance)) {
      return this.parseUpdateCommand(utterance);
    }

    // Default to update action
    return {
      action: 'update',
      target: this.identifyTarget(utterance),
      value: this.extractValue(utterance)
    };
  }

  /**
   * Check if utterance is a navigation command
   */
  private isNavigationCommand(utterance: string): boolean {
    return /(go to|navigate to|switch to|move to|open) /.test(utterance);
  }

  /**
   * Parse navigation command
   */
  private parseNavigationCommand(utterance: string): VoiceCommand['parsedIntent'] {
    if (/circuit\s+(\d+)/i.test(utterance)) {
      const match = utterance.match(/circuit\s+(\d+)/i);
      const circuitNumber = parseInt(match![1]);

      return {
        action: 'navigate',
        target: { circuitNumber },
        value: ''
      };
    }

    if (/board\s+(.+)/i.test(utterance)) {
      const match = utterance.match(/board\s+(.+)/i);
      const boardName = match![1].trim();

      return {
        action: 'navigate',
        target: { boardName },
        value: ''
      };
    }

    return {
      action: 'navigate',
      target: {},
      value: ''
    };
  }

  /**
   * Check if utterance is a clear command
   */
  private isClearCommand(utterance: string): boolean {
    return /\b(clear|empty|remove)\b/.test(utterance);
  }

  /**
   * Parse clear command
   */
  private parseClearCommand(utterance: string): VoiceCommand['parsedIntent'] {
    const target = this.identifyTarget(utterance);

    return {
      action: 'clear',
      target,
      value: ''
    };
  }

  /**
   * Check if utterance is an update command
   */
  private isUpdateCommand(utterance: string): boolean {
    return /(set|update|change|enter|fill)/i.test(utterance);
  }

  /**
   * Parse update command
   */
  private parseUpdateCommand(utterance: string): VoiceCommand['parsedIntent'] {
    const target = this.identifyTarget(utterance);
    const value = this.extractValue(utterance);

    return {
      action: 'update',
      target,
      value
    };
  }

  /**
   * Identify field target from utterance
   */
  private identifyTarget(utterance: string): VoiceCommand['parsedIntent']['target'] {
    const certificateMappings = this.fieldMappings['EICR'] || [];

    for (const field of certificateMappings) {
      const fieldNameVariations = [
        field.displayName.toLowerCase(),
        field.fieldName.toLowerCase().replace(/_/g, ' '),
        field.fieldName.toLowerCase()
      ];

      for (const variation of fieldNameVariations) {
        if (utterance.includes(variation)) {
          return { fieldName: field.fieldName };
        }
      }
    }

    return {};
  }

  /**
   * Extract value from utterance
   */
  private extractValue(utterance: string): string {
    // Common patterns for value extraction
    const patterns = [
      /(?:set|update|change|enter|fill).*?to\s+(.+)/i,
      /(?:is|are|equals)\s+(.+)/i,
      /\s+(\d+(?:\.\d+)?)\s*$/,
      /\s+(['"].*?['"])\s*$/
    ];

    for (const pattern of patterns) {
      const match = utterance.match(pattern);
      if (match && match[1]) {
        return match[1].replace(/['"]/g, '');
      }
    }

    return '';
  }

  /**
   * Calculate confidence score for command parsing
   */
  private calculateConfidence(parsedCommand: VoiceCommand['parsedIntent'], utterance: string): number {
    let confidence = 0;

    // Base confidence based on action recognition
    if (parsedCommand.action) {
      confidence += 0.3;
    }

    // Add confidence for target identification
    if (parsedCommand.target.fieldName) {
      confidence += 0.3;
    }

    // Add confidence for value extraction
    if (parsedCommand.value && parsedCommand.value.length > 0) {
      confidence += 0.3;
    }

    // Bonus for exact field name matches
    const fieldMappings = this.fieldMappings['EICR'] || [];
    const exactMatch = fieldMappings.some(field =>
      utterance.includes(field.fieldName.toLowerCase()) ||
      utterance.includes(field.displayName.toLowerCase())
    );

    if (exactMatch) {
      confidence += 0.1;
    }

    return Math.min(confidence, 1.0);
  }

  /**
   * Build field path from command
   */
  buildFieldPath(command: VoiceCommand): string {
    const { target, action } = command.parsedIntent;

    if (!target.fieldName) {
      return '';
    }

    // Handle circuit-specific fields
    if (this.context.activeCircuitPosition && this.isCircuitField(target.fieldName)) {
      return `circuits.${this.context.activeCircuitPosition}.${target.fieldName}`;
    }

    // Handle board-specific fields
    if (this.context.activeBoardId && this.isBoardField(target.fieldName)) {
      return `boards.${this.context.activeBoardId}.${target.fieldName}`;
    }

    return target.fieldName;
  }

  /**
   * Check if field belongs to circuits
   */
  private isCircuitField(fieldName: string): boolean {
    const circuitFields = [
      'circuit_designation', 'circuit_description', 'protective_device',
      'rating', 'r1_r2', 'zs', 'insulation_resistance_l_e', 'polarity',
      'rcd_time', 'remarks'
    ];

    return circuitFields.includes(fieldName);
  }

  /**
   * Check if field belongs to boards
   */
  private isBoardField(fieldName: string): boolean {
    const boardFields = [
      'main_protective_device', 'residual_current_device', 'circuit_protection',
      'zdbbs', 'remarks'
    ];

    return boardFields.includes(fieldName);
  }

  /**
   * Generate confirmation message for command execution
   */
  generateConfirmation(command: VoiceCommand, success: boolean): string {
    if (!success) {
      return "Sorry, I couldn't process that command.";
    }

    const { target, value } = command.parsedIntent;

    if (target.fieldName) {
      const displayName = this.getFieldDisplayName(target.fieldName);
      if (value) {
        return `Updated ${displayName} to ${value}`;
      } else {
        return `Cleared ${displayName}`;
      }
    }

    if (target.circuitNumber) {
      return `Switched to Circuit ${target.circuitNumber}`;
    }

    if (target.boardName) {
      return `Switched to Board ${target.boardName}`;
    }

    return "Command executed successfully";
  }

  /**
   * Get display name for field
   */
  private getFieldDisplayName(fieldName: string): string {
    const mappings = Object.values(this.fieldMappings).flat();
    const field = mappings.find(f => f.fieldName === fieldName);

    return field ? field.displayName : fieldName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  /**
   * Get available field mappings for certificate type
   */
  getFieldMappings(certificateType: string = 'EICR'): FieldIdentifier[] {
    return this.fieldMappings[certificateType] || this.fieldMappings['EICR'] || [];
  }

  /**
   * Find field by name or pattern
   */
  findField(searchTerm: string, certificateType: string = 'EICR'): FieldIdentifier | null {
    const fields = this.getFieldMappings(certificateType);
    const term_lower = searchTerm.toLowerCase();

    return fields.find(field =>
      field.fieldName.toLowerCase().includes(term_lower) ||
      field.displayName.toLowerCase().includes(term_lower)
    ) || null;
  }

  /**
   * Validate field value
   */
  validateField(fieldName: string, value: any, certificateType: string = 'EICR'): {
    valid: boolean;
    error?: string;
  } {
    const field = this.findField(fieldName, certificateType);

    if (!field) {
      return { valid: false, error: 'Field not found' };
    }

    if (!field.validation) {
      return { valid: true };
    }

    // Type validation
    if (field.fieldType === 'number') {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      if (isNaN(numValue)) {
        return { valid: false, error: 'Value must be a number' };
      }
      value = numValue;
    }

    // Range validation
    if (field.validation.min !== undefined && value < field.validation.min) {
      return { valid: false, error: `Value must be at least ${field.validation.min}` };
    }

    if (field.validation.max !== undefined && value > field.validation.max) {
      return { valid: false, error: `Value must be at most ${field.validation.max}` };
    }

    // Pattern validation
    if (field.validation.pattern && typeof value === 'string') {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(value)) {
        return { valid: false, error: 'Value format is invalid' };
      }
    }

    return { valid: true };
  }
}

// Export singleton instance
export const voiceFieldMappingService = new VoiceFieldMappingService();
