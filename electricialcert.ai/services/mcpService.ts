// Legacy MCP Service - Stub for backwards compatibility
// This service is deprecated and will be replaced by DeepAgents
// All methods return stub responses until migration is complete

export interface MCPTool {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface MCPToolResult {
  success: boolean;
  result?: any;
  error?: string;
}

export class MCPService {
  private tools: Map<string, MCPTool> = new Map();
  private initialized = false;

  constructor() {
    console.info('MCPService: Using stub implementation. Will be replaced by DeepAgents.');
  }

  /**
   * Initialize the MCP service
   */
  async initialize(): Promise<void> {
    this.initialized = true;
    console.log('[MCPService Stub] Initialized');
  }

  /**
   * Check if service is initialized
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Register a tool - stub implementation
   */
  registerTool(tool: MCPTool): void {
    this.tools.set(tool.name, tool);
    console.log('[MCPService Stub] Tool registered:', tool.name);
  }

  /**
   * Get available tools
   */
  getTools(): MCPTool[] {
    return Array.from(this.tools.values());
  }

  /**
   * Execute a tool - stub implementation
   */
  async executeTool(toolName: string, parameters: Record<string, any>): Promise<MCPToolResult> {
    console.log('[MCPService Stub] executeTool:', { toolName, parameters });

    if (!this.tools.has(toolName)) {
      return {
        success: false,
        error: `Tool '${toolName}' not found`
      };
    }

    return {
      success: false,
      error: 'MCP tool execution is being migrated to DeepAgents'
    };
  }

  /**
   * Process a natural language request - stub implementation
   */
  async processRequest(request: string): Promise<MCPToolResult> {
    console.log('[MCPService Stub] processRequest:', request);
    return {
      success: false,
      error: 'Natural language processing is being migrated to DeepAgents'
    };
  }

  /**
   * Get tool by name
   */
  getTool(name: string): MCPTool | undefined {
    return this.tools.get(name);
  }

  /**
   * Clear all tools
   */
  clearTools(): void {
    this.tools.clear();
  }

  /**
   * Reset the service
   */
  reset(): void {
    this.tools.clear();
    this.initialized = false;
  }
}

// Create singleton instance
export const mcpService = new MCPService();

export default mcpService;
