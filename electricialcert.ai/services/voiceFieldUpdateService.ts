/**
 * Voice Field Update Service
 * Handles the actual updating of certificate fields from voice commands
 * Integrates with Langflow for AI processing and field updates
 *
 * Now enhanced with voiceFieldRegistry for Excel-like field path addressing:
 * - boards[0].circuits[1].r1_r2
 * - sections.client.name
 * - observations[0].code
 */

import { langflowService } from './langflowService';
import {
  voiceFieldMappingService,
  VoiceCommand,
  FieldIdentifier
} from './voiceFieldMappingService';
import {
  voiceFieldRegistry,
  VoiceFieldDefinition,
  VoiceFieldContext
} from './voiceFieldRegistry';
import { VoiceAgentData } from './livekitService';

export interface FieldUpdate {
  fieldPath: string;
  value: any;
  previousValue?: any;
  timestamp: Date;
  source: 'voice' | 'manual' | 'ai';
}

export interface UpdateResult {
  success: boolean;
  fieldUpdate?: FieldUpdate;
  confirmation: string;
  error?: string;
}

export class VoiceFieldUpdateService {
  private updateCallback: ((updates: Record<string, any>) => void) | null = null;
  private certificateData: any = null;
  private updateHistory: FieldUpdate[] = [];

  /**
   * Initialize the service with certificate data and update callback
   */
  initialize(
    certificateId: string,
    certificateData: any,
    onFieldUpdate: (updates: Record<string, any>) => void
  ): void {
    this.certificateData = certificateData;
    this.updateCallback = onFieldUpdate;
    
    // Initialize voice mapping context
    voiceFieldMappingService.setContext({
      activeCertificateId: certificateId
    });
  }

  /**
   * Process a voice command and update the appropriate field
   */
  async processVoiceCommand(utterance: string): Promise<UpdateResult> {
    try {
      // First, try to get AI enhancement from Langflow
      const aiResponse = await this.enhanceWithAI(utterance);
      
      // Parse the command (potentially enhanced by AI)
      const enhancedUtterance = aiResponse.enhancedCommand || utterance;
      const command = voiceFieldMappingService.parseVoiceCommand(enhancedUtterance);
      
      // Validate the command
      if (command.confidence < 0.5) {
        return {
          success: false,
          confirmation: "I'm not sure what you want to update. Please be more specific.",
          error: 'Low confidence command'
        };
      }

      // Handle navigation commands
      if (command.parsedIntent.action === 'navigate') {
        return this.handleNavigation(command);
      }

      // Build the update object
      const fieldUpdate = this.buildFieldUpdate(command);
      
      if (!fieldUpdate) {
        return {
          success: false,
          confirmation: "I couldn't identify which field to update.",
          error: 'Field mapping failed'
        };
      }

      // Apply the update
      const result = await this.applyFieldUpdate(fieldUpdate, command);
      
      // Generate confirmation with AI if available
      const confirmation = aiResponse.confirmation || 
        voiceFieldMappingService.generateConfirmation(command, result.success);
      
      return {
        ...result,
        confirmation
      };
      
    } catch (error) {
      console.error('Error processing voice command:', error);
      return {
        success: false,
        confirmation: "Sorry, I encountered an error processing your command.",
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Enhance voice command with AI for better understanding
   */
  private async enhanceWithAI(utterance: string): Promise<{
    enhancedCommand?: string;
    confirmation?: string;
    fieldUpdates?: Record<string, any>;
  }> {
    try {
      const response = await langflowService.sendMessage(
        `Parse this voice command for electrical certificate field update: "${utterance}"`,
        {
          certificateType: this.certificateData?.type,
          currentSection: this.certificateData?.currentSection,
          formData: this.certificateData
        }
      );

      // Extract structured data from AI response
      if (response.data && response.data.fieldUpdates) {
        return {
          fieldUpdates: response.data.fieldUpdates,
          confirmation: response.message
        };
      }

      return {
        enhancedCommand: response.data?.enhancedCommand || utterance,
        confirmation: response.message
      };
    } catch (error) {
      console.warn('AI enhancement failed, falling back to direct parsing:', error);
      return {};
    }
  }

  /**
   * Build field update object from command
   */
  private buildFieldUpdate(command: VoiceCommand): FieldUpdate | null {
    const fieldPath = voiceFieldMappingService.buildFieldPath(command);
    
    // Get current value
    const currentValue = this.getFieldValue(fieldPath);
    
    // Determine the update value
    let updateValue = command.parsedIntent.value;
    
    // Type conversion based on field
    if (typeof currentValue === 'number' && typeof updateValue === 'string') {
      updateValue = parseFloat(updateValue) || 0;
    }
    
    // For clear action, set to empty/null
    if (command.parsedIntent.action === 'clear') {
      updateValue = typeof currentValue === 'number' ? 0 : '';
    }

    return {
      fieldPath,
      value: updateValue,
      previousValue: currentValue,
      timestamp: new Date(),
      source: 'voice'
    };
  }

  /**
   * Apply field update to certificate
   */
  private async applyFieldUpdate(
    fieldUpdate: FieldUpdate, 
    command: VoiceCommand
  ): Promise<UpdateResult> {
    if (!this.updateCallback) {
      return {
        success: false,
        confirmation: "Update system not initialized",
        error: 'No update callback'
      };
    }

    try {
      // Build the update object based on field path
      const updates = this.buildUpdateObject(fieldUpdate.fieldPath, fieldUpdate.value, command);
      
      // Apply the update
      this.updateCallback(updates);
      
      // Add to history
      this.updateHistory.push(fieldUpdate);
      if (this.updateHistory.length > 50) {
        this.updateHistory.shift();
      }

      // Update context with last updated field
      voiceFieldMappingService.setContext({
        lastUpdatedField: {
          certificateId: voiceFieldMappingService.getContext()?.activeCertificateId || '',
          fieldPath: fieldUpdate.fieldPath,
          fieldType: typeof fieldUpdate.value === 'number' ? 'number' : 'text',
          currentValue: fieldUpdate.value
        }
      });

      return {
        success: true,
        fieldUpdate,
        confirmation: voiceFieldMappingService.generateConfirmation(command, true)
      };
      
    } catch (error) {
      console.error('Error applying field update:', error);
      return {
        success: false,
        confirmation: "Failed to update the field",
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Build update object for certificate
   */
  private buildUpdateObject(
    fieldPath: string, 
    value: any,
    command: VoiceCommand
  ): Record<string, any> {
    const parts = fieldPath.split('.');
    
    // Handle circuit updates
    if (parts[0] === 'circuits' && parts[1] && parts[2]) {
      const circuitIndex = parseInt(parts[1]) - 1; // Convert to 0-based index
      const fieldName = parts[2];
      
      // Get current circuits array
      const circuits = this.certificateData?.circuit_tests || [];
      
      // Ensure circuit exists
      while (circuits.length <= circuitIndex) {
        circuits.push(this.createEmptyCircuit(circuits.length + 1));
      }
      
      // Update the specific field
      circuits[circuitIndex] = {
        ...circuits[circuitIndex],
        [fieldName]: value
      };
      
      return { circuit_tests: circuits };
    }
    
    // Handle board updates
    if (parts[0] === 'boards' && parts[1] && parts[2]) {
      const boardId = parts[1];
      const fieldName = parts[2];
      
      // Get current boards array
      const boards = this.certificateData?.boards || [];
      const boardIndex = boards.findIndex((b: any) => 
        b.id === boardId || b.db_name === boardId
      );
      
      if (boardIndex >= 0) {
        boards[boardIndex] = {
          ...boards[boardIndex],
          [fieldName]: value
        };
        return { boards };
      }
    }
    
    // Handle top-level fields
    return { [fieldPath]: value };
  }

  /**
   * Create empty circuit object
   */
  private createEmptyCircuit(position: number): any {
    return {
      id: position.toString(),
      circuitDesignation: `Circuit ${position}`,
      circuitDescription: '',
      protectiveDevice: '',
      rating: '',
      rcdType: '',
      rcdRating: '',
      r1_r2: '',
      zs: '',
      insulation_resistance_l_e: '',
      polarity: '',
      rcd_time: '',
      remarks: ''
    };
  }

  /**
   * Handle navigation commands
   */
  private handleNavigation(command: VoiceCommand): UpdateResult {
    const { target } = command.parsedIntent;
    
    if (target.circuitNumber !== undefined) {
      voiceFieldMappingService.setContext({
        activeCircuitPosition: target.circuitNumber
      });
      return {
        success: true,
        confirmation: `Navigated to Circuit ${target.circuitNumber}. Ready for input.`
      };
    }
    
    if (target.boardName) {
      voiceFieldMappingService.setContext({
        activeBoardId: target.boardName
      });
      return {
        success: true,
        confirmation: `Navigated to Board ${target.boardName}. Ready for input.`
      };
    }
    
    return {
      success: false,
      confirmation: "Please specify where you want to navigate to."
    };
  }

  /**
   * Get current value of a field
   */
  private getFieldValue(fieldPath: string): any {
    if (!this.certificateData) return undefined;
    
    const parts = fieldPath.split('.');
    let value = this.certificateData;
    
    for (const part of parts) {
      if (value && typeof value === 'object') {
        value = value[part];
      } else {
        return undefined;
      }
    }
    
    return value;
  }

  /**
   * Undo last voice update
   */
  undoLastUpdate(): UpdateResult {
    if (this.updateHistory.length === 0) {
      return {
        success: false,
        confirmation: "No updates to undo"
      };
    }
    
    const lastUpdate = this.updateHistory.pop();
    if (!lastUpdate || !this.updateCallback) {
      return {
        success: false,
        confirmation: "Cannot undo last update"
      };
    }
    
    // Restore previous value
    const updates = this.buildUpdateObject(
      lastUpdate.fieldPath, 
      lastUpdate.previousValue,
      {
        utterance: 'undo',
        parsedIntent: {
          action: 'update',
          target: { fieldName: lastUpdate.fieldPath },
          value: lastUpdate.previousValue
        },
        timestamp: new Date(),
        confidence: 1
      } as VoiceCommand
    );
    
    this.updateCallback(updates);
    
    return {
      success: true,
      confirmation: `Undone: ${lastUpdate.fieldPath} restored to ${lastUpdate.previousValue || 'empty'}`
    };
  }

  /**
   * Get update history
   */
  getUpdateHistory(): FieldUpdate[] {
    return [...this.updateHistory];
  }

  /**
   * Clear all data
   */
  clear(): void {
    this.updateCallback = null;
    this.certificateData = null;
    this.updateHistory = [];
    voiceFieldMappingService.clearContext();
    voiceFieldRegistry.clearContext();
  }

  // ============================================================
  // NEW: Excel-like Field Path Support via VoiceFieldRegistry
  // ============================================================

  /**
   * Process VoiceAgentData from LiveKit with Excel-like field paths
   * Supports:
   * - field_path: "boards[0].circuits[1].r1_r2"
   * - field_updates: [{path: "...", value: ...}, ...]
   * - Context: active_board_index, active_circuit_index, active_section
   */
  processVoiceAgentData(data: VoiceAgentData): UpdateResult[] {
    const results: UpdateResult[] = [];

    // Update context from voice data
    if (data.active_board_index !== undefined) {
      voiceFieldRegistry.setContext({ activeBoardIndex: data.active_board_index });
    }
    if (data.active_circuit_index !== undefined) {
      voiceFieldRegistry.setContext({ activeCircuitIndex: data.active_circuit_index });
    }
    if (data.active_section !== undefined) {
      voiceFieldRegistry.setContext({ activeSection: data.active_section });
    }

    // Process single precise field update
    if (data.field_path && data.field_value !== undefined) {
      const result = this.processFieldPathUpdate(
        data.field_path,
        data.field_value,
        data.field_type
      );
      results.push(result);
    }

    // Process batch updates
    if (data.field_updates && data.field_updates.length > 0) {
      for (const update of data.field_updates) {
        const result = this.processFieldPathUpdate(
          update.path,
          update.value,
          update.type
        );
        results.push(result);
      }
    }

    // Process legacy simple field mappings for backward compatibility
    const legacyResults = this.processLegacyFieldMappings(data);
    results.push(...legacyResults);

    return results;
  }

  /**
   * Process a single field path update using the registry
   */
  private processFieldPathUpdate(
    path: string,
    value: any,
    type?: string
  ): UpdateResult {
    // Get field definition from registry
    const fieldDef = voiceFieldRegistry.getFieldByPath(path);

    // Get current value
    const currentValue = this.getFieldValueByPath(path);

    // Parse and validate value
    let parsedValue = value;
    if (fieldDef) {
      parsedValue = voiceFieldRegistry.parseValue(fieldDef, String(value));

      // Validation
      if (fieldDef.validation) {
        const error = this.validateFieldValue(parsedValue, fieldDef);
        if (error) {
          return {
            success: false,
            confirmation: `Cannot update ${fieldDef.displayName}: ${error}`,
            error
          };
        }
      }
    }

    // Build the update
    const fieldUpdate: FieldUpdate = {
      fieldPath: path,
      value: parsedValue,
      previousValue: currentValue,
      timestamp: new Date(),
      source: 'voice'
    };

    // Apply the update
    if (this.updateCallback) {
      const updates = this.buildUpdateFromPath(path, parsedValue);
      this.updateCallback(updates);

      // Add to history
      this.updateHistory.push(fieldUpdate);
      if (this.updateHistory.length > 50) {
        this.updateHistory.shift();
      }

      const displayName = fieldDef?.displayName || this.formatPathAsDisplayName(path);
      const unit = fieldDef?.unit || '';
      const valueWithUnit = unit ? `${parsedValue} ${unit}` : parsedValue;

      return {
        success: true,
        fieldUpdate,
        confirmation: `Updated ${displayName} to ${valueWithUnit}`
      };
    }

    return {
      success: false,
      confirmation: 'Update system not initialized',
      error: 'No update callback'
    };
  }

  /**
   * Process legacy field mappings for backward compatibility
   */
  private processLegacyFieldMappings(data: VoiceAgentData): UpdateResult[] {
    const results: UpdateResult[] = [];
    const legacyMappings: Record<string, string> = {
      customer_name: 'client_name',
      customer_phone: 'client_phone',
      customer_email: 'client_email',
      installation_address: 'client_address',
      certificate_number: 'certificate_number',
      ze_reading: 'external_earth_fault_loop_impedance'
    };

    for (const [voiceKey, certKey] of Object.entries(legacyMappings)) {
      const value = (data as any)[voiceKey];
      if (value !== undefined && value !== null) {
        const result = this.processFieldPathUpdate(certKey, value);
        results.push(result);
      }
    }

    // Handle legacy circuit data
    if (data.circuit) {
      const circuitIndex = voiceFieldRegistry.getContext().activeCircuitIndex ?? 0;
      const circuitMappings: Record<string, string> = {
        name: 'circuitDesignation',
        type: 'protectiveDevice',
        rating: 'rating',
        points_served: 'circuitDescription',
        zs_reading: 'zs'
      };

      for (const [voiceKey, circuitKey] of Object.entries(circuitMappings)) {
        const value = (data.circuit as any)[voiceKey];
        if (value !== undefined && value !== null) {
          const path = `circuit_tests[${circuitIndex}].${circuitKey}`;
          const result = this.processFieldPathUpdate(path, value);
          results.push(result);
        }
      }
    }

    return results;
  }

  /**
   * Get field value using Excel-like path
   */
  private getFieldValueByPath(path: string): any {
    if (!this.certificateData) return undefined;

    const parts = this.parseFieldPath(path);
    let value = this.certificateData;

    for (const part of parts) {
      if (value === undefined || value === null) return undefined;

      if (part.index !== undefined) {
        value = value[part.key]?.[part.index];
      } else {
        value = value[part.key];
      }
    }

    return value;
  }

  /**
   * Build update object from Excel-like path
   */
  private buildUpdateFromPath(path: string, value: any): Record<string, any> {
    const parts = this.parseFieldPath(path);

    // Handle circuit_tests paths: circuit_tests[0].r1_r2
    if (parts[0].key === 'circuit_tests' && parts[0].index !== undefined) {
      const circuits = [...(this.certificateData?.circuit_tests || [])];
      const index = parts[0].index;

      // Ensure circuit exists
      while (circuits.length <= index) {
        circuits.push(this.createEmptyCircuit(circuits.length + 1));
      }

      // Update the field
      if (parts[1]) {
        circuits[index] = {
          ...circuits[index],
          [parts[1].key]: value
        };
      }

      return { circuit_tests: circuits };
    }

    // Handle boards paths: boards[0].zdb
    if (parts[0].key === 'boards' && parts[0].index !== undefined) {
      const boards = [...(this.certificateData?.boards || [])];
      const index = parts[0].index;

      // Ensure board exists
      while (boards.length <= index) {
        boards.push({ id: (boards.length + 1).toString() });
      }

      // Update the field
      if (parts[1]) {
        boards[index] = {
          ...boards[index],
          [parts[1].key]: value
        };
      }

      return { boards };
    }

    // Handle observations paths: observations[0].code
    if (parts[0].key === 'observations' && parts[0].index !== undefined) {
      const observations = [...(this.certificateData?.observations || [])];
      const index = parts[0].index;

      // Ensure observation exists
      while (observations.length <= index) {
        observations.push({ id: (observations.length + 1).toString() });
      }

      // Update the field
      if (parts[1]) {
        observations[index] = {
          ...observations[index],
          [parts[1].key]: value
        };
      }

      return { observations };
    }

    // Handle simple paths
    return { [path]: value };
  }

  /**
   * Parse Excel-like field path
   */
  private parseFieldPath(path: string): Array<{ key: string; index?: number }> {
    const parts: Array<{ key: string; index?: number }> = [];
    const regex = /([a-zA-Z_][a-zA-Z0-9_]*)(?:\[(\d+)\])?/g;
    let match;

    while ((match = regex.exec(path)) !== null) {
      parts.push({
        key: match[1],
        index: match[2] !== undefined ? parseInt(match[2]) : undefined
      });
    }

    return parts;
  }

  /**
   * Format path as display name
   */
  private formatPathAsDisplayName(path: string): string {
    // circuit_tests[0].r1_r2 -> "Circuit 1 R1+R2"
    const circuitMatch = path.match(/circuit_tests\[(\d+)\]\.(\w+)/);
    if (circuitMatch) {
      const circuitNum = parseInt(circuitMatch[1]) + 1;
      const fieldName = this.formatFieldName(circuitMatch[2]);
      return `Circuit ${circuitNum} ${fieldName}`;
    }

    // boards[0].zdb -> "Board 1 Zdb"
    const boardMatch = path.match(/boards\[(\d+)\]\.(\w+)/);
    if (boardMatch) {
      const boardNum = parseInt(boardMatch[1]) + 1;
      const fieldName = this.formatFieldName(boardMatch[2]);
      return `Board ${boardNum} ${fieldName}`;
    }

    // observations[0].code -> "Observation 1 Code"
    const obsMatch = path.match(/observations\[(\d+)\]\.(\w+)/);
    if (obsMatch) {
      const obsNum = parseInt(obsMatch[1]) + 1;
      const fieldName = this.formatFieldName(obsMatch[2]);
      return `Observation ${obsNum} ${fieldName}`;
    }

    return this.formatFieldName(path);
  }

  /**
   * Format field name for display
   */
  private formatFieldName(fieldName: string): string {
    return fieldName
      .replace(/_/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\b\w/g, c => c.toUpperCase())
      .replace(/R1 R2/i, 'R1+R2')
      .replace(/Ze/i, 'Ze')
      .replace(/Zs/i, 'Zs')
      .replace(/Zdb/i, 'Zdb');
  }

  /**
   * Validate field value against definition
   */
  private validateFieldValue(value: any, fieldDef: VoiceFieldDefinition): string | null {
    if (!fieldDef.validation) return null;

    const { min, max, pattern, required } = fieldDef.validation;

    if (required && (value === undefined || value === null || value === '')) {
      return `${fieldDef.displayName} is required`;
    }

    if (fieldDef.type === 'number') {
      const numValue = typeof value === 'number' ? value : parseFloat(value);
      if (isNaN(numValue)) {
        return 'Must be a number';
      }
      if (min !== undefined && numValue < min) {
        return `Must be at least ${min}`;
      }
      if (max !== undefined && numValue > max) {
        return `Must be at most ${max}`;
      }
    }

    if (pattern && typeof value === 'string') {
      const regex = new RegExp(pattern);
      if (!regex.test(value)) {
        return 'Invalid format';
      }
    }

    return null;
  }

  /**
   * Set active circuit context
   */
  setActiveCircuit(index: number): void {
    voiceFieldRegistry.setContext({ activeCircuitIndex: index });
    voiceFieldMappingService.setContext({ activeCircuitPosition: index + 1 });
  }

  /**
   * Set active board context
   */
  setActiveBoard(index: number): void {
    voiceFieldRegistry.setContext({ activeBoardIndex: index });
  }

  /**
   * Set active section context
   */
  setActiveSection(section: string): void {
    voiceFieldRegistry.setContext({ activeSection: section });
    voiceFieldMappingService.setContext({ currentSection: section });
  }
}

// Export singleton instance
export const voiceFieldUpdateService = new VoiceFieldUpdateService();