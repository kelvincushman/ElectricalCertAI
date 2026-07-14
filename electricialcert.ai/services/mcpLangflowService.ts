// Legacy MCP Langflow Service - Stub for backwards compatibility
// This service is deprecated and will be replaced by DeepAgents
// All methods return stub responses until migration is complete

export interface MCPContext {
  userId: string;
  certificateId?: string;
  mode: 'certificate' | 'knowledge';
  currentSection?: string;
}

export interface MCPResponse {
  success: boolean;
  message: string;
  data?: Record<string, any>;
  error?: string;
}

export class MCPLangflowService {
  private context: MCPContext | null = null;
  private initialized = false;

  constructor() {
    console.info('MCPLangflowService: Using stub implementation. Will be replaced by DeepAgents.');
  }

  /**
   * Initialize the service with user context
   */
  async initialize(userId: string, certificateId?: string): Promise<void> {
    this.context = {
      userId,
      certificateId,
      mode: 'certificate'
    };
    this.initialized = true;
    console.log('[MCPLangflowService Stub] Initialized with context:', this.context);
  }

  /**
   * Check if service is initialized
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Set the current mode
   */
  setMode(mode: 'certificate' | 'knowledge'): void {
    if (this.context) {
      this.context.mode = mode;
    }
  }

  /**
   * Get current mode
   */
  getMode(): 'certificate' | 'knowledge' {
    return this.context?.mode || 'certificate';
  }

  /**
   * Process a message - stub implementation
   */
  async processMessage(message: string): Promise<MCPResponse> {
    console.log('[MCPLangflowService Stub] processMessage:', message);
    return {
      success: false,
      message: 'AI processing is being upgraded. This feature will be available soon.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  /**
   * Store a document in the knowledge base - stub implementation
   */
  async storeDocument(
    content: string,
    metadata?: Record<string, any>
  ): Promise<MCPResponse> {
    console.log('[MCPLangflowService Stub] storeDocument:', { content: content.substring(0, 50), metadata });
    return {
      success: true,
      message: 'Document storage is being upgraded. Content will be indexed when migration completes.',
    };
  }

  /**
   * Query the knowledge base - stub implementation
   */
  async queryKnowledge(query: string): Promise<MCPResponse> {
    console.log('[MCPLangflowService Stub] queryKnowledge:', query);
    return {
      success: false,
      message: 'Knowledge queries are being upgraded. Please use the voice assistant or BS7671 documentation.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  /**
   * Update a certificate field - stub implementation
   */
  async updateCertificateField(
    field: string,
    value: string | number
  ): Promise<MCPResponse> {
    console.log('[MCPLangflowService Stub] updateCertificateField:', { field, value });
    return {
      success: false,
      message: 'Field updates via AI are being upgraded. Please update fields manually.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  /**
   * Get certificate context
   */
  getContext(): MCPContext | null {
    return this.context;
  }

  /**
   * Reset the service
   */
  reset(): void {
    this.context = null;
    this.initialized = false;
  }
}

// Create singleton instance
export const mcpLangflowService = new MCPLangflowService();

export default mcpLangflowService;
