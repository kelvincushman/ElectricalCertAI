// Legacy Langflow Service - Stub for backwards compatibility
// This service is deprecated and will be replaced by DeepAgents
// All methods return stub responses until migration is complete

export interface LangflowConfig {
  url: string;
  apiKey: string;
  flowId: string;
}

export interface LangflowMessage {
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface LangflowResponse {
  message: string;
  data?: Record<string, any>;
  suggestions?: string[];
  confidence?: number;
  error?: string;
}

export class LangflowService {
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    console.info('LangflowService: Using stub implementation. Will be replaced by DeepAgents.');
  }

  private generateSessionId(): string {
    return `stub-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Service is deprecated - always returns false
   */
  isAvailable(): boolean {
    return false;
  }

  /**
   * Stub implementation - returns placeholder response
   */
  async sendMessage(
    message: string,
    _context?: {
      certificateType?: string;
      currentSection?: string;
      formData?: Record<string, any>;
      imageData?: string;
    }
  ): Promise<LangflowResponse> {
    console.log('[LangflowService Stub] sendMessage:', message);
    return {
      message: 'AI assistant is being upgraded. This feature will be available soon.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  /**
   * Stub implementation for image processing
   */
  async processImage(
    _imageData: string,
    _imageType: 'distribution_board' | 'certificate' | 'installation',
    _additionalContext?: string
  ): Promise<LangflowResponse> {
    return {
      message: 'Image processing is being upgraded. Please use the camera AI feature instead.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  /**
   * Stub implementation for field suggestions
   */
  async getFieldSuggestions(
    _certificateType: string,
    _fieldName: string,
    _currentValue: string,
    _formData: Record<string, any>
  ): Promise<string[]> {
    // Return empty array - no suggestions from stub
    return [];
  }

  /**
   * Stub implementation for certificate validation
   */
  async validateCertificateData(
    _certificateType: string,
    _formData: Record<string, any>
  ): Promise<{
    isValid: boolean;
    errors: string[];
    warnings: string[];
  }> {
    // Return valid by default - real validation will be in DeepAgents
    return {
      isValid: true,
      errors: [],
      warnings: ['AI validation is being upgraded. Manual review recommended.']
    };
  }

  /**
   * Stub implementation for electrical knowledge
   */
  async askElectricalQuestion(_question: string): Promise<LangflowResponse> {
    return {
      message: 'Knowledge queries are being upgraded. Please use the voice assistant or check BS7671 documentation.',
      error: 'Service being migrated to DeepAgents'
    };
  }

  resetSession(): void {
    this.sessionId = this.generateSessionId();
  }

  getSessionId(): string {
    return this.sessionId;
  }
}

// Create singleton instance
export const langflowService = new LangflowService();

export default langflowService;
