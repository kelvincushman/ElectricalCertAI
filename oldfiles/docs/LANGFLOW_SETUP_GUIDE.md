# Langflow Setup Guide for ElectricalCertAI

This guide will help you create a Langflow flow that serves as the AI brain for your electrical certification application.

## Overview

Langflow will act as the intelligent core that:
- Processes voice commands from electricians
- Guides users through certificate completion
- Validates electrical data against BS 7671 standards
- Provides conversational assistance via Sparky

## Step 1: Access Your Langflow Instance

1. Open your Langflow instance: http://vm-aigentisflow-riy6fa-afaf7d-18-171-67-29.traefik.me
2. Navigate to your ElectricalCertAI flow (ID: 99d747d4-fdb8-4974-9aca-a3baa6b90bd5)

## Step 2: Build the Core Flow Components

Your flow should include these essential components:

### A. Input Components
1. **Chat Input** - To receive messages from the app
   - Name it: "UserInput"
   - This receives voice transcriptions and text queries

### B. Processing Components

1. **Prompt Component** - System prompt for electrical context
   ```
   You are Sparky, an expert electrical assistant helping UK electricians complete certification forms.
   
   Your knowledge includes:
   - BS 7671 IET Wiring Regulations
   - All 28 certificate types (EIC, EICR, MEIWC, etc.)
   - Electrical testing procedures and values
   - UK electrical standards and best practices
   
   You should:
   - Guide users through form completion step by step
   - Validate input values against regulations
   - Explain technical concepts clearly
   - Extract entities from natural language (client names, addresses, test values)
   - Suggest appropriate values based on context
   ```

2. **LLM Component** (OpenAI/Claude/Gemini)
   - Connect to your preferred LLM
   - Temperature: 0.3 (for consistent, accurate responses)
   - Model: GPT-4 or Claude (for best results)

3. **Memory Component** (ConversationBufferMemory)
   - Maintains context across the conversation
   - Remembers certificate details being filled

### C. Specialized Components for Electrical Context

1. **Custom Component** - Entity Extraction
   Create a custom component to extract:
   - Client information (name, address, phone)
   - Technical values (Zs, Ze, circuit details)
   - Test results (insulation resistance, RCD times)

2. **Validation Component**
   - Validates extracted values against BS 7671
   - Example validations:
     - Zs values within limits for MCB type
     - RCD disconnection times < 40ms
     - Insulation resistance > 1MΩ

### D. Output Components
1. **Chat Output** - Returns structured response to the app
2. **Parse Data** - Extracts entities for form filling

## Step 3: Flow Structure

```
[Chat Input] 
    ↓
[System Prompt + User Message]
    ↓
[LLM with Memory]
    ↓
[Entity Extraction]
    ↓
[Validation Check]
    ↓
[Format Response]
    ↓
[Chat Output]
```

## Step 4: Example Flow Logic

### Voice Command Processing
When user says: "Client name is John Smith at 42 High Street"

Flow should:
1. Extract entities:
   - client_name: "John Smith"
   - client_address: "42 High Street"
2. Validate if needed
3. Return structured response:
   ```json
   {
     "response": "I've recorded John Smith at 42 High Street as the client details.",
     "entities": {
       "client_name": "John Smith",
       "client_address": "42 High Street"
     },
     "action": "update_fields"
   }
   ```

### Technical Query Handling
When user asks: "What's the maximum Zs for a 32A Type B MCB?"

Flow should:
1. Recognize technical query
2. Retrieve regulation data
3. Return: "The maximum Zs value for a 32A Type B MCB is 1.37Ω at 230V according to BS 7671."

## Step 5: Integration with Your App

### API Endpoint
Your flow exposes an API at:
```
POST http://vm-aigentisflow-riy6fa-afaf7d-18-171-67-29.traefik.me/api/v1/run/99d747d4-fdb8-4974-9aca-a3baa6b90bd5
```

### Request Format
```json
{
  "input_value": "User's message or voice command",
  "output_type": "chat",
  "input_type": "chat",
  "tweaks": {
    "session_id": "unique-session-id",
    "context": {
      "certificateType": "EIC",
      "currentSection": "client_details",
      "previousValues": {
        "installation_address": "123 Main St"
      }
    }
  }
}
```

### Response Handling
The app expects responses in this format:
```json
{
  "output": "Sparky's response text",
  "entities": {
    "field_name": "extracted_value"
  },
  "action": "update_fields|navigate|validate|explain",
  "validation": {
    "isValid": true,
    "errors": [],
    "warnings": []
  }
}
```

## Step 6: Testing Your Flow

1. **Test in Langflow UI**:
   - Use the playground to test various inputs
   - Verify entity extraction works
   - Check validation logic

2. **Test via API**:
   ```bash
   curl -X POST http://vm-aigentisflow-riy6fa-afaf7d-18-171-67-29.traefik.me/api/v1/run/99d747d4-fdb8-4974-9aca-a3baa6b90bd5 \
     -H "Content-Type: application/json" \
     -H "x-api-key: sk-xlNQOfcE8CK9gnrPjqi6f_dR5lMeTeiaJbmopXFZRwg" \
     -d '{
       "input_value": "Start a new EIC certificate for John Smith",
       "output_type": "chat",
       "input_type": "chat"
     }'
   ```

## Step 7: Enhancing the Flow

### Add These Features Over Time:

1. **Document Loader** - Load BS 7671 regulations as context
2. **Vector Store** - For semantic search of electrical codes
3. **Tools/Functions** - For calculations (cable sizing, diversity)
4. **Conditional Routing** - Different paths for different certificate types
5. **Output Parsers** - Structured extraction of multiple entities

## Step 8: Connect to Your App

The integration is already set up in your app:
- `langflowService.ts` handles communication
- `VoiceAssistant.tsx` component uses it
- Just ensure your flow returns the expected JSON structure

## Common Issues and Solutions

1. **"Component outdated" errors**: Update components in Langflow UI
2. **Database errors**: Remove/reconfigure database components if not needed
3. **No response**: Check LLM API keys are configured in Langflow
4. **Slow responses**: Use streaming for better UX

## Next Steps

1. Start with a simple flow that echoes input
2. Add LLM processing
3. Implement entity extraction
4. Add validation logic
5. Test with real electrical scenarios

Remember: The flow is the brain that makes your app intelligent. Start simple and iterate!