# Electrician Knowledge Base & Certification Agent - Immediate Setup

## What You're Building

This is a comprehensive AI assistant that serves as both:
1. **Electrician Knowledge Base** - Answers practical electrical questions, code lookups, troubleshooting
2. **Certification Agent** - Helps with exam prep, tracks progress, provides personalized learning

## Quick Import Steps

### Step 1: Import the Main Flow (Electrician Assistant)

1. In your Langflow dashboard, click **"New Flow"** or **"Import"**
2. Select **"Import from JSON"** 
3. Copy and paste this JSON:

```json
{
  "data": {
    "nodes": [
      {
        "id": "ChatInput-1",
        "type": "genericNode",
        "position": {"x": 100, "y": 300},
        "data": {
          "type": "ChatInput",
          "node": {
            "template": {
              "input_value": {"type": "str", "value": "", "display_name": "Electrician Query"}
            },
            "display_name": "Electrician Question Input"
          }
        }
      },
      {
        "id": "Agent-1", 
        "type": "genericNode",
        "position": {"x": 400, "y": 300},
        "data": {
          "type": "Agent",
          "node": {
            "template": {
              "agent_name": {"type": "str", "value": "ElectricalMaster", "display_name": "Agent Name"},
              "system_prompt": {
                "type": "str",
                "value": "You are ElectricalMaster, an expert AI assistant for electricians and electrical certification candidates.\n\nYour capabilities:\n1. KNOWLEDGE BASE: Answer practical electrical questions, code lookups, troubleshooting, safety procedures\n2. CERTIFICATION AGENT: Help with exam prep, track progress, provide personalized learning paths\n\nFor electricians, focus on:\n- Practical solutions and real-world applications\n- Safety-first approach\n- Code compliance (NEC, local codes)\n- Troubleshooting methodologies\n- Best practices and industry standards\n\nFor certification candidates:\n- Exam-focused explanations\n- Progress tracking\n- Weak area identification\n- Practice questions and scenarios\n- Study plan recommendations\n\nAlways prioritize safety and code compliance. Cite specific NEC articles when relevant.",
                "display_name": "System Prompt"
              },
              "llm_model": {"type": "str", "value": "gpt-4", "display_name": "LLM Model"},
              "temperature": {"type": "float", "value": 0.1, "display_name": "Temperature"}
            },
            "display_name": "ElectricalMaster Agent"
          }
        }
      },
      {
        "id": "VectorSearch-1",
        "type": "genericNode", 
        "position": {"x": 700, "y": 200},
        "data": {
          "type": "AstraDB",
          "node": {
            "template": {
              "collection_name": {"type": "str", "value": "electrical_knowledge", "display_name": "Collection Name"},
              "search_type": {"type": "str", "value": "similarity", "display_name": "Search Type"},
              "search_score_threshold": {"type": "float", "value": 0.7, "display_name": "Score Threshold"}
            },
            "display_name": "Electrical Knowledge DB"
          }
        }
      },
      {
        "id": "WebSearch-1",
        "type": "genericNode",
        "position": {"x": 700, "y": 400}, 
        "data": {
          "type": "TavilySearchAPI",
          "node": {
            "template": {
              "search_domains": {"type": "list", "value": ["nfpa.org", "nec.org", "osha.gov", "ieee.org"], "display_name": "Search Domains"},
              "max_results": {"type": "int", "value": 5, "display_name": "Max Results"}
            },
            "display_name": "Electrical Web Search"
          }
        }
      },
      {
        "id": "ChatOutput-1",
        "type": "genericNode",
        "position": {"x": 1000, "y": 300},
        "data": {
          "type": "ChatOutput", 
          "node": {
            "template": {
              "should_store_message": {"type": "bool", "value": true, "display_name": "Store Message"}
            },
            "display_name": "ElectricalMaster Response"
          }
        }
      }
    ],
    "edges": [
      {"id": "edge-1", "source": "ChatInput-1", "sourceHandle": "message", "target": "Agent-1", "targetHandle": "input"},
      {"id": "edge-2", "source": "Agent-1", "sourceHandle": "response", "target": "ChatOutput-1", "targetHandle": "message"}
    ]
  },
  "description": "ElectricalMaster - AI Assistant for Electricians and Certification",
  "name": "ElectricalMaster Assistant"
}
```

### Step 2: Import the Data Ingestion Flow

1. Create another new flow
2. Import this JSON:

```json
{
  "data": {
    "nodes": [
      {
        "id": "ChatInput-Data",
        "type": "genericNode",
        "position": {"x": 100, "y": 300},
        "data": {
          "type": "ChatInput",
          "node": {
            "template": {
              "input_value": {"type": "str", "value": "", "display_name": "Content to Process"}
            },
            "display_name": "Content Input"
          }
        }
      },
      {
        "id": "URLLoader-1",
        "type": "genericNode",
        "position": {"x": 400, "y": 200},
        "data": {
          "type": "URLLoader",
          "node": {
            "template": {
              "urls": {"type": "list", "value": [], "display_name": "URLs to Process"}
            },
            "display_name": "Web Content Loader"
          }
        }
      },
      {
        "id": "PDFLoader-1", 
        "type": "genericNode",
        "position": {"x": 400, "y": 400},
        "data": {
          "type": "PDFLoader",
          "node": {
            "template": {
              "file_path": {"type": "str", "value": "", "display_name": "PDF File Path"}
            },
            "display_name": "PDF Content Loader"
          }
        }
      },
      {
        "id": "TextSplitter-1",
        "type": "genericNode",
        "position": {"x": 700, "y": 300},
        "data": {
          "type": "RecursiveCharacterTextSplitter",
          "node": {
            "template": {
              "chunk_size": {"type": "int", "value": 1000, "display_name": "Chunk Size"},
              "chunk_overlap": {"type": "int", "value": 200, "display_name": "Chunk Overlap"}
            },
            "display_name": "Content Splitter"
          }
        }
      },
      {
        "id": "Embeddings-1",
        "type": "genericNode",
        "position": {"x": 1000, "y": 300},
        "data": {
          "type": "OpenAIEmbeddings",
          "node": {
            "template": {
              "model": {"type": "str", "value": "text-embedding-3-small", "display_name": "Model"}
            },
            "display_name": "Create Embeddings"
          }
        }
      },
      {
        "id": "VectorStore-1",
        "type": "genericNode",
        "position": {"x": 1300, "y": 300},
        "data": {
          "type": "AstraDB",
          "node": {
            "template": {
              "collection_name": {"type": "str", "value": "electrical_knowledge", "display_name": "Collection Name"}
            },
            "display_name": "Store in Knowledge Base"
          }
        }
      },
      {
        "id": "ChatOutput-Data",
        "type": "genericNode", 
        "position": {"x": 1600, "y": 300},
        "data": {
          "type": "ChatOutput",
          "node": {
            "template": {
              "should_store_message": {"type": "bool", "value": false, "display_name": "Store Message"}
            },
            "display_name": "Processing Status"
          }
        }
      }
    ],
    "edges": [
      {"id": "edge-1", "source": "ChatInput-Data", "sourceHandle": "message", "target": "URLLoader-1", "targetHandle": "urls"},
      {"id": "edge-2", "source": "URLLoader-1", "sourceHandle": "documents", "target": "TextSplitter-1", "targetHandle": "documents"},
      {"id": "edge-3", "source": "PDFLoader-1", "sourceHandle": "documents", "target": "TextSplitter-1", "targetHandle": "documents"},
      {"id": "edge-4", "source": "TextSplitter-1", "sourceHandle": "chunks", "target": "Embeddings-1", "targetHandle": "texts"},
      {"id": "edge-5", "source": "Embeddings-1", "sourceHandle": "embeddings", "target": "VectorStore-1", "targetHandle": "embeddings"},
      {"id": "edge-6", "source": "VectorStore-1", "sourceHandle": "status", "target": "ChatOutput-Data", "targetHandle": "message"}
    ]
  },
  "description": "Data Ingestion Pipeline for Electrical Content",
  "name": "Electrical Content Processor"
}
```

### Step 3: Configure API Keys

In your Langflow settings, add these environment variables:

```
OPENAI_API_KEY=your_openai_key
ASTRA_DB_TOKEN=your_astra_token  
ASTRA_DB_API_ENDPOINT=your_astra_endpoint
TAVILY_API_KEY=your_tavily_key
```

### Step 4: Test Your Setup

1. **Test the Assistant:**
   - Open "ElectricalMaster Assistant" flow
   - Click "Playground"
   - Ask: "What's the minimum wire size for a 20 amp circuit?"

2. **Test Data Processing:**
   - Open "Electrical Content Processor" flow  
   - Click "Playground"
   - Input URLs of electrical content to process

## What This Gives You

### For Electricians:
- Instant answers to electrical questions
- Code lookup and interpretation
- Troubleshooting guidance
- Safety procedure reminders
- Best practice recommendations

### For Certification Candidates:
- Exam-focused explanations
- Progress tracking capabilities
- Personalized study recommendations
- Practice question generation
- Weak area identification

## Next Steps

1. Start with basic questions to test functionality
2. Add your own electrical content through the data processor
3. Customize the system prompts for your specific needs
4. Add more specialized components as needed

The system is designed to grow with your needs - start simple and add complexity as you become more comfortable with the platform.

