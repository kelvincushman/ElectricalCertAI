# MCP-Enhanced Electrical Certification Assistant - Setup Instructions

## Quick Start Guide

Since I'm having technical difficulties accessing your Langflow interface directly, here are the complete instructions to set up your MCP-enhanced electrical certification assistant flows manually through your Langflow UI.

## Step 1: Upload Custom Components

1. **Access Component Management**
   - In your Langflow dashboard, click on "Components" in the left sidebar
   - Select "Custom Components" or "Upload Components"

2. **Upload Each Component File**
   Upload these files one by one through the Langflow UI:
   - `twelve_labs_component.py` - Video analysis component
   - `firecrawl_component.py` - Web scraping component  
   - `pdf_processor_component.py` - PDF processing component
   - `data_ingestion_orchestrator.py` - Data orchestration component
   - `mcp_enhanced_agent.py` - Main MCP agent
   - `mcp_data_ingestion_tool.py` - MCP data ingestion tool

## Step 2: Import Flow JSON Files

1. **Import Main Flow**
   - Go to your Langflow dashboard
   - Click "Import" or "New Flow" → "Import from JSON"
   - Upload `mcp_enhanced_electrical_flow.json`
   - This creates your main electrical certification assistant

2. **Import Data Ingestion Flow**
   - Create another new flow
   - Import `mcp_data_ingestion_flow.json`
   - This creates your data processing pipeline

## Step 3: Configure MCP Servers

### Set up MCP Tools Components

For each MCP Tools component in your flows:

1. **Data Ingestion MCP Server**
   ```json
   {
     "name": "data_ingestion_server",
     "command": "uvx",
     "args": ["langflow-mcp-server", "--flow-id", "data-ingestion-flow"],
     "env": {}
   }
   ```

2. **Astra DB MCP Server**
   ```json
   {
     "name": "astra_db_server", 
     "command": "npx",
     "args": ["@datastax/astra-db-mcp-server"],
     "env": {
       "ASTRA_DB_TOKEN": "YOUR_ASTRA_DB_TOKEN",
       "ASTRA_DB_API_ENDPOINT": "YOUR_ASTRA_DB_ENDPOINT"
     }
   }
   ```

3. **Web Search MCP Server**
   ```json
   {
     "name": "web_search_server",
     "command": "uvx", 
     "args": ["mcp-server-fetch"],
     "env": {}
   }
   ```

## Step 4: Configure API Keys

Add these environment variables to your Langflow .env file or through the UI:

```env
# Core APIs
OPENAI_API_KEY=your_openai_api_key
TWELVE_LABS_API_KEY=your_twelve_labs_api_key
FIRECRAWL_API_KEY=your_firecrawl_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key

# Database
ASTRA_DB_TOKEN=your_astra_db_token
ASTRA_DB_API_ENDPOINT=your_astra_db_endpoint

# Search
TAVILY_API_KEY=your_tavily_api_key
```

## Step 5: Test the Flows

1. **Test Data Ingestion Flow**
   - Open the data ingestion flow
   - Click "Playground"
   - Send a test message like: `{"content_type": "mixed", "sources": ["https://example.com"], "processing_mode": "standard"}`

2. **Test Main Assistant Flow**
   - Open the main electrical certification flow
   - Click "Playground" 
   - Ask a question like: "What are the GFCI requirements for bathrooms in the NEC?"

## Step 6: Enable MCP Server Mode

1. **Expose Flows as MCP Tools**
   - In each flow, click "Share" → "MCP Server"
   - Click "Edit Tools" 
   - Configure tool names and descriptions:
     - Data Ingestion Flow: "electrical_data_ingestion" - "Process electrical content from videos, web, and PDFs"
     - Main Flow: "electrical_assistant" - "Answer electrical certification questions"

2. **Connect MCP Clients**
   - Use the auto-install option for local clients
   - Copy the JSON configuration for external clients

## Troubleshooting

### Common Issues:

1. **Components not loading**: Ensure all Python dependencies are installed
2. **MCP servers not connecting**: Check that uvx and npx are properly installed
3. **API errors**: Verify all API keys are correctly configured
4. **Flow import errors**: Check that JSON files are valid and components are uploaded first

### Getting Help:

- Check the Langflow logs for detailed error messages
- Use MCP Inspector to debug MCP server connections
- Test individual components before testing full flows

## Next Steps

Once both flows are working:
1. Customize the system prompts for your specific use case
2. Add your own electrical content sources
3. Configure user profiles and progress tracking
4. Set up voice integration with ElevenLabs
5. Deploy to production with proper security measures

The system is designed to be modular - you can start with basic functionality and gradually add more advanced features as needed.

