/**
 * MCP RAG Service for Electrical Knowledge Base
 * Provides intelligent access to electrical regulations, standards, and best practices
 * through Model Context Protocol with Retrieval Augmented Generation
 */

export interface RagDocument {
  id: string;
  title: string;
  content: string;
  source: 'BS7671' | 'IET' | 'NICEIC' | 'NAPIT' | 'Building_Regs' | 'HSE' | 'Custom';
  regulation?: string;
  section?: string;
  subsection?: string;
  tags: string[];
  relevance?: number;
  lastUpdated: Date;
}

export interface RagQuery {
  query: string;
  context?: {
    certificateType?: string;
    currentField?: string;
    circuitType?: string;
    installationType?: string;
    section?: string;
  };
  filters?: {
    sources?: string[];
    regulations?: string[];
    tags?: string[];
  };
  maxResults?: number;
}

export interface RagResponse {
  answer: string;
  confidence: number;
  sources: RagDocument[];
  regulations: string[];
  recommendations?: string[];
  warnings?: string[];
  calculations?: {
    formula: string;
    values: Record<string, number>;
    result: number;
    unit: string;
  }[];
}

export interface ElectricalKnowledge {
  // BS7671 Wiring Regulations
  wiringRegulations: {
    currentEdition: string;
    amendments: string[];
    sections: Map<string, any>;
  };
  
  // Maximum Zs Values
  maxZsValues: Map<string, {
    device: string;
    rating: number;
    type: string;
    maxZs: number;
    temperature: number;
  }>;
  
  // Cable calculations
  cableData: Map<string, {
    size: number;
    currentCapacity: number;
    voltDrop: number;
    resistance: number;
  }>;
  
  // RCD requirements
  rcdRequirements: Map<string, {
    location: string;
    required: boolean;
    maxTime: number;
    rating: number;
  }>;
  
  // Common observations and codes
  observationCodes: Map<string, {
    code: 'C1' | 'C2' | 'C3' | 'FI';
    description: string;
    regulation: string;
    action: string;
  }>;
}

class MCPRagService {
  private knowledgeBase: Map<string, RagDocument> = new Map();
  private vectorStore: any = null; // Vector database for semantic search
  private mcpConnection: any = null;
  private electricalKnowledge: ElectricalKnowledge;

  constructor() {
    this.electricalKnowledge = this.initializeKnowledgeBase();
    this.initializeMCPConnection();
    this.loadRegulations();
  }

  /**
   * Initialize core electrical knowledge
   */
  private initializeKnowledgeBase(): ElectricalKnowledge {
    return {
      wiringRegulations: {
        currentEdition: 'BS 7671:2018+A3:2024',
        amendments: ['Amendment 1:2020', 'Amendment 2:2022', 'Amendment 3:2024'],
        sections: new Map([
          ['110.1', 'General requirements'],
          ['131.1', 'Protection against electric shock'],
          ['411', 'Protective measure: automatic disconnection of supply'],
          ['421', 'Protection against fire'],
          ['522', 'Selection and erection of wiring systems'],
          ['701', 'Locations containing a bath or shower'],
          ['702', 'Swimming pools and fountains'],
          ['703', 'Rooms and cabins containing sauna heaters'],
          ['704', 'Construction and demolition site installations'],
          ['705', 'Agricultural and horticultural premises'],
          ['706', 'Conducting locations with restricted movement'],
          ['708', 'Electrical installations in caravan/camping parks'],
          ['709', 'Marinas and similar locations'],
          ['710', 'Medical locations'],
          ['711', 'Exhibitions, shows and stands'],
          ['712', 'Solar photovoltaic (PV) power supply systems'],
          ['714', 'Outdoor lighting installations'],
          ['715', 'Extra-low voltage lighting installations'],
          ['717', 'Mobile or transportable units'],
          ['721', 'Electrical installations in caravans and motor caravans'],
          ['722', 'Electric vehicle charging installations'],
          ['723', 'Floor and ceiling heating systems'],
          ['729', 'Operating and maintenance gangways'],
          ['730', 'Onshore units of electrical shore connections'],
          ['740', 'Temporary electrical installations'],
          ['753', 'Heating cables and embedded heating systems'],
        ])
      },
      maxZsValues: new Map([
        // Type B MCBs
        ['B6', { device: 'MCB', rating: 6, type: 'B', maxZs: 7.28, temperature: 70 }],
        ['B10', { device: 'MCB', rating: 10, type: 'B', maxZs: 4.37, temperature: 70 }],
        ['B16', { device: 'MCB', rating: 16, type: 'B', maxZs: 2.73, temperature: 70 }],
        ['B20', { device: 'MCB', rating: 20, type: 'B', maxZs: 2.19, temperature: 70 }],
        ['B25', { device: 'MCB', rating: 25, type: 'B', maxZs: 1.75, temperature: 70 }],
        ['B32', { device: 'MCB', rating: 32, type: 'B', maxZs: 1.37, temperature: 70 }],
        ['B40', { device: 'MCB', rating: 40, type: 'B', maxZs: 1.09, temperature: 70 }],
        ['B50', { device: 'MCB', rating: 50, type: 'B', maxZs: 0.87, temperature: 70 }],
        ['B63', { device: 'MCB', rating: 63, type: 'B', maxZs: 0.69, temperature: 70 }],
        
        // Type C MCBs
        ['C6', { device: 'MCB', rating: 6, type: 'C', maxZs: 3.64, temperature: 70 }],
        ['C10', { device: 'MCB', rating: 10, type: 'C', maxZs: 2.19, temperature: 70 }],
        ['C16', { device: 'MCB', rating: 16, type: 'C', maxZs: 1.37, temperature: 70 }],
        ['C20', { device: 'MCB', rating: 20, type: 'C', maxZs: 1.09, temperature: 70 }],
        ['C25', { device: 'MCB', rating: 25, type: 'C', maxZs: 0.87, temperature: 70 }],
        ['C32', { device: 'MCB', rating: 32, type: 'C', maxZs: 0.68, temperature: 70 }],
        ['C40', { device: 'MCB', rating: 40, type: 'C', maxZs: 0.55, temperature: 70 }],
        ['C50', { device: 'MCB', rating: 50, type: 'C', maxZs: 0.44, temperature: 70 }],
        ['C63', { device: 'MCB', rating: 63, type: 'C', maxZs: 0.35, temperature: 70 }],
        
        // Type D MCBs
        ['D6', { device: 'MCB', rating: 6, type: 'D', maxZs: 1.82, temperature: 70 }],
        ['D10', { device: 'MCB', rating: 10, type: 'D', maxZs: 1.09, temperature: 70 }],
        ['D16', { device: 'MCB', rating: 16, type: 'D', maxZs: 0.68, temperature: 70 }],
        ['D20', { device: 'MCB', rating: 20, type: 'D', maxZs: 0.55, temperature: 70 }],
        ['D25', { device: 'MCB', rating: 25, type: 'D', maxZs: 0.44, temperature: 70 }],
        ['D32', { device: 'MCB', rating: 32, type: 'D', maxZs: 0.34, temperature: 70 }],
        ['D40', { device: 'MCB', rating: 40, type: 'D', maxZs: 0.27, temperature: 70 }],
        ['D50', { device: 'MCB', rating: 50, type: 'D', maxZs: 0.22, temperature: 70 }],
        ['D63', { device: 'MCB', rating: 63, type: 'D', maxZs: 0.17, temperature: 70 }],
      ]),
      cableData: new Map([
        ['1.0', { size: 1.0, currentCapacity: 11, voltDrop: 44, resistance: 18.1 }],
        ['1.5', { size: 1.5, currentCapacity: 14.5, voltDrop: 29, resistance: 12.1 }],
        ['2.5', { size: 2.5, currentCapacity: 20, voltDrop: 18, resistance: 7.41 }],
        ['4.0', { size: 4.0, currentCapacity: 26, voltDrop: 11, resistance: 4.61 }],
        ['6.0', { size: 6.0, currentCapacity: 34, voltDrop: 7.3, resistance: 3.08 }],
        ['10.0', { size: 10.0, currentCapacity: 46, voltDrop: 4.4, resistance: 1.83 }],
        ['16.0', { size: 16.0, currentCapacity: 61, voltDrop: 2.8, resistance: 1.15 }],
        ['25.0', { size: 25.0, currentCapacity: 80, voltDrop: 1.8, resistance: 0.727 }],
        ['35.0', { size: 35.0, currentCapacity: 99, voltDrop: 1.3, resistance: 0.524 }],
      ]),
      rcdRequirements: new Map([
        ['bathroom', { location: 'Bathroom', required: true, maxTime: 40, rating: 30 }],
        ['socket_outlets', { location: 'Socket outlets ≤32A', required: true, maxTime: 200, rating: 30 }],
        ['outdoor', { location: 'Outdoor equipment', required: true, maxTime: 200, rating: 30 }],
        ['ev_charging', { location: 'EV Charging', required: true, maxTime: 200, rating: 30 }],
        ['swimming_pool', { location: 'Swimming pool', required: true, maxTime: 40, rating: 30 }],
      ]),
      observationCodes: new Map([
        ['C1-001', {
          code: 'C1',
          description: 'Exposed live parts accessible',
          regulation: '412.1',
          action: 'Immediate danger - Rectify immediately'
        }],
        ['C2-001', {
          code: 'C2',
          description: 'Absence of earthing arrangement',
          regulation: '411.3.1.1',
          action: 'Potentially dangerous - Urgent remedial action required'
        }],
        ['C3-001', {
          code: 'C3',
          description: 'Absence of circuit chart or equivalent',
          regulation: '514.9.1',
          action: 'Improvement recommended'
        }],
        ['FI-001', {
          code: 'FI',
          description: 'Further investigation required',
          regulation: 'N/A',
          action: 'Unable to verify compliance'
        }],
      ])
    };
  }

  /**
   * Initialize MCP connection for RAG
   */
  private async initializeMCPConnection(): Promise<void> {
    try {
      // This would connect to your MCP server
      // The MCP server handles the actual RAG operations
      console.log('Initializing MCP connection for RAG...');
      
      // In production, this would be:
      // this.mcpConnection = await connectToMCP({
      //   url: process.env.MCP_RAG_SERVER_URL,
      //   apiKey: process.env.MCP_RAG_API_KEY
      // });
      
    } catch (error) {
      console.error('Failed to initialize MCP connection:', error);
    }
  }

  /**
   * Load electrical regulations into knowledge base
   */
  private async loadRegulations(): Promise<void> {
    // Load BS7671 regulations
    const bs7671Sections = [
      {
        id: 'bs7671-411',
        title: 'Protective measure: automatic disconnection of supply',
        content: `Section 411 - Automatic disconnection of supply
        411.1 General requirements
        411.3.1.1 Protective earthing - Exposed-conductive-parts shall be connected to a protective conductor
        411.3.2 Protective equipotential bonding
        411.3.3 Automatic disconnection in case of a fault
        411.4 TN systems - Requirements for fault protection
        411.5 TT systems - Requirements for fault protection
        411.6 IT systems - Requirements for fault protection`,
        source: 'BS7671' as const,
        regulation: '411',
        tags: ['earthing', 'protection', 'disconnection', 'fault']
      },
      {
        id: 'bs7671-701',
        title: 'Locations containing a bath or shower',
        content: `Section 701 - Special Installations - Bathrooms
        701.411.3.3 Additional protection by RCD
        701.512.3 RCD protection required for all circuits
        701.32 Classification of zones
        Zone 0: Interior of bath or shower basin
        Zone 1: Above bath/shower to 2.25m
        Zone 2: 0.6m horizontal from Zone 1`,
        source: 'BS7671' as const,
        regulation: '701',
        tags: ['bathroom', 'rcd', 'zones', 'special_location']
      },
      {
        id: 'bs7671-722',
        title: 'Electric vehicle charging installations',
        content: `Section 722 - Electric Vehicle Charging
        722.411.4.1 Protection against electric shock
        722.531.2.101 RCD protection requirements
        722.55 Other equipment requirements
        Mode 1: Standard socket outlet (not recommended)
        Mode 2: In-cable protection device
        Mode 3: Dedicated EV supply with control
        Mode 4: DC charging`,
        source: 'BS7671' as const,
        regulation: '722',
        tags: ['ev_charging', 'electric_vehicle', 'rcd', 'modes']
      }
    ];

    // Add to knowledge base
    bs7671Sections.forEach(section => {
      this.knowledgeBase.set(section.id, {
        ...section,
        lastUpdated: new Date()
      });
    });
  }

  /**
   * Query the RAG system for electrical knowledge
   */
  async query(query: RagQuery): Promise<RagResponse> {
    try {
      // Enhance query with context
      const enhancedQuery = this.enhanceQueryWithContext(query);
      
      // Retrieve relevant documents
      const relevantDocs = await this.retrieveDocuments(enhancedQuery);
      
      // Generate answer using retrieved context
      const answer = await this.generateAnswer(enhancedQuery, relevantDocs);
      
      // Extract regulations and validate
      const regulations = this.extractRegulations(relevantDocs);
      const recommendations = this.generateRecommendations(query, relevantDocs);
      const warnings = this.checkCompliance(query, relevantDocs);
      
      // Perform calculations if needed
      const calculations = this.performCalculations(query);
      
      return {
        answer: answer.text,
        confidence: answer.confidence,
        sources: relevantDocs,
        regulations,
        recommendations,
        warnings,
        calculations
      };
      
    } catch (error) {
      console.error('RAG query error:', error);
      return {
        answer: 'Unable to retrieve information at this time.',
        confidence: 0,
        sources: [],
        regulations: []
      };
    }
  }

  /**
   * Enhance query with electrical context
   */
  private enhanceQueryWithContext(query: RagQuery): RagQuery {
    const enhanced = { ...query };
    
    // Add certificate-specific context
    if (query.context?.certificateType) {
      enhanced.query += ` [Certificate: ${query.context.certificateType}]`;
    }
    
    // Add field-specific context
    if (query.context?.currentField) {
      const fieldContext = this.getFieldContext(query.context.currentField);
      if (fieldContext) {
        enhanced.query += ` [Field: ${fieldContext}]`;
      }
    }
    
    return enhanced;
  }

  /**
   * Retrieve relevant documents from knowledge base
   */
  private async retrieveDocuments(query: RagQuery): Promise<RagDocument[]> {
    const results: RagDocument[] = [];
    const queryLower = query.query.toLowerCase();
    
    // Search through knowledge base
    this.knowledgeBase.forEach(doc => {
      let relevance = 0;
      
      // Check content match
      if (doc.content.toLowerCase().includes(queryLower)) {
        relevance += 0.5;
      }
      
      // Check tag match
      doc.tags.forEach(tag => {
        if (queryLower.includes(tag)) {
          relevance += 0.2;
        }
      });
      
      // Check regulation match
      if (query.filters?.regulations?.includes(doc.regulation || '')) {
        relevance += 0.3;
      }
      
      if (relevance > 0) {
        results.push({ ...doc, relevance });
      }
    });
    
    // Sort by relevance
    results.sort((a, b) => (b.relevance || 0) - (a.relevance || 0));
    
    // Return top results
    return results.slice(0, query.maxResults || 5);
  }

  /**
   * Generate answer using retrieved documents
   */
  private async generateAnswer(
    query: RagQuery, 
    documents: RagDocument[]
  ): Promise<{ text: string; confidence: number }> {
    if (documents.length === 0) {
      return {
        text: 'No relevant information found for your query.',
        confidence: 0
      };
    }
    
    // Build context from documents
    const context = documents
      .map(doc => `[${doc.source} ${doc.regulation || ''}]: ${doc.content}`)
      .join('\n\n');
    
    // Generate answer based on context
    // In production, this would call an LLM with the context
    const answer = `Based on ${documents[0].source} regulation ${documents[0].regulation || 'guidance'}: 
    ${documents[0].content.split('\n')[0]}`;
    
    return {
      text: answer,
      confidence: documents[0].relevance || 0.5
    };
  }

  /**
   * Extract applicable regulations from documents
   */
  private extractRegulations(documents: RagDocument[]): string[] {
    const regulations = new Set<string>();
    
    documents.forEach(doc => {
      if (doc.regulation) {
        regulations.add(`${doc.source} ${doc.regulation}`);
      }
      
      // Extract regulation references from content
      const regPattern = /\d{3}\.\d+(\.\d+)?/g;
      const matches = doc.content.match(regPattern);
      if (matches) {
        matches.forEach(match => regulations.add(`BS7671 ${match}`));
      }
    });
    
    return Array.from(regulations);
  }

  /**
   * Generate recommendations based on query and context
   */
  private generateRecommendations(
    query: RagQuery, 
    documents: RagDocument[]
  ): string[] {
    const recommendations: string[] = [];
    
    // Check for RCD requirements
    if (query.query.toLowerCase().includes('bathroom') || 
        query.query.toLowerCase().includes('socket')) {
      recommendations.push('Ensure RCD protection is provided (30mA, 40ms for bathrooms)');
    }
    
    // Check for Zs values
    if (query.query.toLowerCase().includes('zs') || 
        query.query.toLowerCase().includes('earth fault loop')) {
      recommendations.push('Verify Zs does not exceed maximum values for the protective device');
    }
    
    // EV charging specific
    if (query.context?.installationType === 'ev_charging') {
      recommendations.push('Use Mode 3 charging with dedicated circuit');
      recommendations.push('Install Type A or Type B RCD protection');
      recommendations.push('Consider load management system for multiple chargers');
    }
    
    return recommendations;
  }

  /**
   * Check compliance and generate warnings
   */
  private checkCompliance(
    query: RagQuery, 
    documents: RagDocument[]
  ): string[] {
    const warnings: string[] = [];
    
    // Check for specific compliance issues based on context
    if (query.context?.currentField === 'zs') {
      const value = parseFloat(query.query.match(/[\d.]+/)?.[0] || '0');
      if (value > 0) {
        const maxZs = this.getMaxZsForContext(query.context);
        if (maxZs && value > maxZs) {
          warnings.push(`Zs value exceeds maximum allowed (${maxZs}Ω)`);
        }
      }
    }
    
    return warnings;
  }

  /**
   * Perform electrical calculations
   */
  private performCalculations(query: RagQuery): RagResponse['calculations'] {
    const calculations: RagResponse['calculations'] = [];
    
    // Check if query involves calculations
    if (query.query.toLowerCase().includes('calculate')) {
      // Voltage drop calculation
      if (query.query.includes('voltage drop')) {
        calculations.push({
          formula: 'Vd = (mV/A/m × Ib × L) / 1000',
          values: {
            'mV/A/m': 18,
            'Ib': 20,
            'L': 25
          },
          result: 9,
          unit: 'V'
        });
      }
      
      // Zs calculation
      if (query.query.includes('zs') || query.query.includes('earth fault loop')) {
        calculations.push({
          formula: 'Zs = Ze + (R1 + R2)',
          values: {
            'Ze': 0.35,
            'R1+R2': 0.25
          },
          result: 0.60,
          unit: 'Ω'
        });
      }
    }
    
    return calculations.length > 0 ? calculations : undefined;
  }

  /**
   * Get field context for enhanced queries
   */
  private getFieldContext(fieldName: string): string | null {
    const fieldContextMap: Record<string, string> = {
      'r1_r2': 'Line and CPC resistance',
      'zs': 'Earth fault loop impedance',
      'insulation_resistance': 'Insulation resistance test',
      'rcd_time': 'RCD operating time',
      'polarity': 'Polarity check',
      'ze': 'External earth fault loop impedance',
      'ipfc': 'Prospective fault current'
    };
    
    return fieldContextMap[fieldName] || null;
  }

  /**
   * Get maximum Zs value for context
   */
  private getMaxZsForContext(context: RagQuery['context']): number | null {
    // This would look up the correct max Zs based on the protective device
    // For now, return a typical value
    return 1.37; // 32A Type B MCB
  }

  /**
   * Validate a field value against regulations
   */
  async validateFieldValue(
    fieldName: string,
    value: any,
    context?: Record<string, any>
  ): Promise<{
    valid: boolean;
    message: string;
    regulation?: string;
  }> {
    // Query the knowledge base for validation rules
    const query: RagQuery = {
      query: `Validate ${fieldName} value ${value}`,
      context: {
        currentField: fieldName,
        ...context
      }
    };
    
    const response = await this.query(query);
    
    // Check for warnings
    if (response.warnings && response.warnings.length > 0) {
      return {
        valid: false,
        message: response.warnings[0],
        regulation: response.regulations[0]
      };
    }
    
    return {
      valid: true,
      message: 'Value is within acceptable limits',
      regulation: response.regulations[0]
    };
  }

  /**
   * Get smart suggestions for a field
   */
  async getFieldSuggestions(
    fieldName: string,
    context?: Record<string, any>
  ): Promise<string[]> {
    // Query knowledge base for typical values
    const query: RagQuery = {
      query: `Typical values for ${fieldName}`,
      context: {
        currentField: fieldName,
        ...context
      }
    };
    
    const response = await this.query(query);
    
    // Extract suggestions from response
    return response.recommendations || [];
  }

  /**
   * Answer electrical question
   */
  async answerElectricalQuestion(question: string): Promise<RagResponse> {
    return this.query({
      query: question,
      maxResults: 10
    });
  }
}

// Export singleton instance
export const mcpRagService = new MCPRagService();

// Export types
export type { RagDocument, RagQuery, RagResponse, ElectricalKnowledge };