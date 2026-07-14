# Langflow MCP Setup Guide for ElectricalCertAI

## Overview

This guide explains how to set up Langflow with MCP (Model Context Protocol) to create iSparky - your AI electrical expert with 50 years of experience.

## Architecture Components

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Your React App │◄────┤   MCP Client    │◄────┤    Langflow     │
│  (Frontend)     │     │  (mcpService)   │     │    Backend      │
└─────────────────┘     └─────────────────┘     └────────┬────────┘
                                                         │
                        ┌────────────────────────────────┼────────────────────────────────┐
                        │                                │                                │
                   ┌────▼─────┐                    ┌────▼─────┐                    ┌────▼─────┐
                   │   MCP    │                    │   MCP    │                    │   MCP    │
                   │Certificate│                    │  Image   │                    │ iSparky  │
                   │  Server  │                    │Recognition│                    │   RAG    │
                   └──────────┘                    └──────────┘                    └──────────┘
```

## Step 1: Langflow Setup

### 1.1 Install Langflow with MCP Support

```bash
# Install Langflow
pip install langflow

# Install MCP dependencies
pip install mcp-server anthropic-mcp

# Install additional requirements for iSparky
pip install chromadb sentence-transformers pypdf2 youtube-transcript-api
```

### 1.2 Start Langflow

```bash
langflow run --host 0.0.0.0 --port 7860
```

## Step 2: Create MCP Servers in Langflow

### 2.1 Certificate Data MCP Server

Create a new Custom Component in Langflow:

```python
from langflow import CustomComponent
from langflow.field_typing import Data
import json

class CertificateMCPServer(CustomComponent):
    display_name = "Certificate MCP Server"
    description = "MCP server for electrical certificate operations"
    
    def build_config(self):
        return {
            "certificate_type": {
                "display_name": "Certificate Type",
                "options": ["EIC", "EICR", "MWC", "EDN", "SCC", "VCR"],
                "value": "EIC"
            }
        }
    
    def build(self, certificate_type: str) -> Data:
        # Certificate schemas
        schemas = {
            "EIC": {
                "client_details": ["name", "address", "phone"],
                "installation": ["type", "address", "description"],
                "supply": ["type", "voltage", "frequency", "phases"],
                "earthing": ["type", "electrode_type", "ra_value"],
                "circuits": ["number", "description", "cable_size", "protection"],
                "test_results": ["ze", "pfc", "zs", "insulation", "polarity"]
            },
            "EICR": {
                "property": ["address", "occupier", "landlord"],
                "extent": ["full", "partial", "sample"],
                "observations": ["code", "location", "description"],
                "test_results": ["ze", "zs", "rcd_times", "insulation"]
            }
        }
        
        # Validation rules
        validations = {
            "zs_limits": {
                "6A_B": 7.67, "10A_B": 4.60, "16A_B": 2.87,
                "20A_B": 2.30, "32A_B": 1.44, "40A_B": 1.15
            },
            "rcd_times": {"30mA": 40, "100mA": 40, "300mA": 40},
            "insulation_min": 1.0  # MΩ
        }
        
        return Data(
            text=json.dumps({
                "certificate_type": certificate_type,
                "schema": schemas.get(certificate_type, {}),
                "validations": validations,
                "mcp_server": "certificate-data"
            })
        )
```

### 2.2 Image Recognition MCP Server

```python
class ImageRecognitionMCPServer(CustomComponent):
    display_name = "Image Recognition MCP"
    description = "MCP server for distribution board image analysis"
    
    def build(self, image_data: str) -> Data:
        # This would integrate with Gemini Vision API
        # For now, return mock data
        
        result = {
            "mcp_server": "image-recognition",
            "tool": "recognize_distribution_board",
            "analysis": {
                "main_switch": {"rating": "100A", "type": "Isolator"},
                "mcbs": [
                    {"position": 1, "rating": "32A", "type": "B", "circuit": "Ring Main"},
                    {"position": 2, "rating": "20A", "type": "B", "circuit": "Radial"},
                    {"position": 3, "rating": "6A", "type": "B", "circuit": "Lighting"}
                ],
                "rcds": [
                    {"position": 0, "rating": "63A", "sensitivity": "30mA", "type": "AC"}
                ],
                "confidence": 0.92
            }
        }
        
        return Data(text=json.dumps(result))
```

### 2.3 iSparky RAG MCP Server

This is the most important component - the AI brain:

```python
class iSparkyRAGServer(CustomComponent):
    display_name = "iSparky RAG"
    description = "50 years of electrical expertise via RAG"
    
    def build_config(self):
        return {
            "query": {"display_name": "Query"},
            "context": {"display_name": "Context", "advanced": True},
            "use_web_search": {"display_name": "Use Web Search", "value": True},
            "use_regulations": {"display_name": "Include BS7671", "value": True}
        }
    
    def build(self, query: str, context: dict = None, 
              use_web_search: bool = True, 
              use_regulations: bool = True) -> Data:
        
        # Initialize knowledge sources
        knowledge_sources = []
        
        if use_regulations:
            # Load BS7671 regulations
            knowledge_sources.append("BS7671 IET Wiring Regulations (18th Edition)")
            
        if use_web_search:
            # Search for relevant electrical engineering content
            knowledge_sources.append("Electrical engineering forums and guides")
        
        # RAG pipeline
        response = {
            "mcp_server": "isparky-knowledge",
            "query": query,
            "response": self.generate_expert_response(query, knowledge_sources),
            "confidence": 0.95,
            "sources": knowledge_sources,
            "context_used": context
        }
        
        return Data(text=json.dumps(response))
    
    def generate_expert_response(self, query: str, sources: list) -> str:
        # This would use your vector DB and LLM
        # Example responses based on common queries
        
        responses = {
            "zs": "The maximum Zs value for a 32A Type B MCB is 1.44Ω at 230V. This ensures disconnection within 0.4s as required by BS7671. Remember to measure at the furthest point of the circuit.",
            "rcd": "RCD testing requires: 1) Half rated current test (no trip), 2) Full rated current test (must trip <300ms), 3) 5x rated current test (must trip <40ms). Always test at 0° and 180°.",
            "bathroom": "Bathroom zones: Zone 0 (inside bath/shower), Zone 1 (above bath to 2.25m), Zone 2 (0.6m around bath/Zone 1). Only SELV (12V) in Zones 0-1, IPX4 minimum required."
        }
        
        # Find relevant response
        for key, response in responses.items():
            if key in query.lower():
                return response
                
        return "Based on my 50 years of experience and BS7671 regulations, I'd need more specific information about your query to provide accurate guidance."
```

## Step 3: Create the Main Langflow Flow

### 3.1 Flow Structure

```
[Chat Input] → [Context Enricher] → [Intent Router] → [MCP Orchestrator]
                                           ↓
                    ┌──────────────────────┼──────────────────────┐
                    │                      │                      │
              [Certificate Flow]    [Technical Query]      [Image Analysis]
                    │                      │                      │
              [MCP Certificate]       [MCP iSparky]        [MCP Image]
                    │                      │                      │
                    └──────────────────────┼──────────────────────┘
                                           ↓
                                    [Response Builder]
                                           ↓
                                     [Chat Output]
```

### 3.2 Context Enricher Component

```python
class ContextEnricher(CustomComponent):
    display_name = "Context Enricher"
    description = "Enriches user input with session context"
    
    def build(self, user_input: str, session_data: dict) -> Data:
        enriched = {
            "original_input": user_input,
            "certificate_type": session_data.get("certificate_type"),
            "current_section": session_data.get("current_section"),
            "completed_fields": session_data.get("completed_fields", {}),
            "timestamp": datetime.now().isoformat()
        }
        
        return Data(text=json.dumps(enriched))
```

### 3.3 Intent Router Component

```python
class IntentRouter(CustomComponent):
    display_name = "Intent Router"
    description = "Routes requests to appropriate MCP servers"
    
    def build(self, enriched_input: str) -> Data:
        data = json.loads(enriched_input)
        user_input = data["original_input"].lower()
        
        # Determine intent
        if any(word in user_input for word in ["photo", "image", "picture", "scan"]):
            intent = "image_analysis"
        elif any(word in user_input for word in ["zs", "ze", "rcd", "mcb", "test", "regulation"]):
            intent = "technical_query"
        elif any(word in user_input for word in ["client", "address", "circuit", "complete"]):
            intent = "certificate_data"
        else:
            intent = "general_query"
            
        return Data(text=json.dumps({
            **data,
            "intent": intent,
            "routing": f"mcp_{intent}"
        }))
```

### 3.4 Response Builder Component

```python
class ResponseBuilder(CustomComponent):
    display_name = "Response Builder"
    description = "Builds structured response for the app"
    
    def build(self, mcp_responses: list) -> Data:
        # Combine responses from different MCP servers
        combined = {
            "response": "",
            "action": "none",
            "data": {},
            "suggestions": [],
            "validation": {"valid": True, "errors": [], "warnings": []}
        }
        
        for response in mcp_responses:
            resp_data = json.loads(response)
            
            if "response" in resp_data:
                combined["response"] = resp_data["response"]
                
            if "action" in resp_data:
                combined["action"] = resp_data["action"]
                
            if "data" in resp_data:
                combined["data"].update(resp_data["data"])
                
            if "validation" in resp_data:
                combined["validation"] = resp_data["validation"]
        
        return Data(text=json.dumps(combined))
```

## Step 4: Configure MCP Endpoints

In your Langflow settings, configure the MCP endpoints:

```python
# langflow_config.py
MCP_SERVERS = {
    "certificate-data": {
        "endpoint": "/mcp/certificate-data",
        "tools": ["get_certificate_template", "validate_certificate"],
        "resources": ["certificate_types", "validation_rules"]
    },
    "image-recognition": {
        "endpoint": "/mcp/image-recognition",
        "tools": ["recognize_distribution_board", "extract_text"],
        "resources": ["supported_formats"]
    },
    "isparky-knowledge": {
        "endpoint": "/mcp/isparky-knowledge",
        "tools": ["ask_expert", "calculate", "get_regulation"],
        "resources": ["electrical_knowledge", "bs7671_sections"]
    }
}
```

## Step 5: Build iSparky's Knowledge Base

### 5.1 Collect Knowledge Sources

```bash
# Create knowledge directory
mkdir isparky_knowledge
cd isparky_knowledge

# Download BS7671 excerpts (ensure you have proper licensing)
# Download electrical YouTube transcripts
# Collect forum posts and guides
```

### 5.2 Process and Embed Knowledge

```python
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter

# Initialize embeddings
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# Create vector store
vectorstore = Chroma(
    collection_name="isparky_knowledge",
    embedding_function=embeddings,
    persist_directory="./isparky_db"
)

# Process documents
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

# Add documents to vector store
for doc in documents:
    chunks = text_splitter.split_text(doc.content)
    vectorstore.add_texts(
        texts=chunks,
        metadatas=[{"source": doc.source, "type": doc.type} for _ in chunks]
    )
```

## Step 6: Test Your Setup

### 6.1 Test MCP Connection

```javascript
// In your app
const testMCP = async () => {
  // Test certificate MCP
  const types = await mcpService.getCertificateTypes();
  console.log('Certificate types:', types);
  
  // Test iSparky
  const answer = await mcpService.askiSparky(
    "What's the maximum Zs for a 32A Type B MCB?"
  );
  console.log('iSparky says:', answer);
};
```

### 6.2 Test Complete Flow

```javascript
// Test full conversation flow
const testFlow = async () => {
  await mcpService.initSession();
  
  const response = await mcpService.processUserInput(
    "I need to create an EIC for John Smith at 42 High Street",
    "voice",
    {
      type: "EIC",
      section: "client_details",
      previousData: {}
    }
  );
  
  console.log('Flow response:', response);
};
```

## Step 7: Deploy and Monitor

1. **Deploy Langflow**: Use Docker or cloud service
2. **Monitor Performance**: Track response times and accuracy
3. **Update Knowledge**: Regularly update iSparky's knowledge base
4. **Collect Feedback**: Learn from electrician interactions

## Troubleshooting

### Common Issues:

1. **"MCP server not found"**: Check server registration in Langflow
2. **"Slow responses"**: Optimize vector search, use caching
3. **"Incorrect answers"**: Improve RAG prompts, add more context
4. **"Connection refused"**: Verify Langflow URL and API keys

## Next Steps

1. Expand iSparky's knowledge with more sources
2. Add calculation tools (cable sizing, diversity)
3. Implement voice streaming for real-time responses
4. Add offline fallback for common queries
5. Create specialized flows for each certificate type

Remember: iSparky's expertise grows with more data and feedback!