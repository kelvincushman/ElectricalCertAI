# Langflow Implementation Guide - Step by Step

## Quick Start: Building Your ElectricalCertAI Brain

### Step 1: Create a New Flow
1. Go to your Langflow instance
2. Create a new flow named "ElectricalCertAI Brain"
3. Clear any default components

### Step 2: Build the Basic Flow

Here's what to add in order:

#### 1. Input Section
- **Component**: Chat Input
- **Settings**: 
  - Input Key: `user_message`
  - Should store messages: Yes

#### 2. Context Builder
- **Component**: Prompt
- **Template**:
```
You are Sparky, an expert UK electrical assistant helping with {certificate_type} certificates.

Current Context:
- Certificate: {certificate_type}
- Section: {current_section}
- Session: {session_id}

User said: {user_message}

Previous data collected:
{previous_values}

Instructions:
1. Extract any electrical data mentioned (client names, addresses, test values, circuit info)
2. Validate values against BS7671 where applicable
3. Suggest the next logical step
4. Format response as JSON with this structure:

{{
  "response": "Your friendly response to the electrician",
  "entities": {{
    "field_name": "extracted_value"
  }},
  "action": "update_fields|navigate|validate|query",
  "validation": {{
    "valid": true,
    "errors": []
  }},
  "next_field": "suggested_next_field"
}}
```

#### 3. LLM Processing
- **Component**: OpenAI (or Claude/Gemini)
- **Settings**:
  - Model: gpt-4 (or gpt-3.5-turbo for testing)
  - Temperature: 0.3
  - Max tokens: 500
  - Response format: JSON mode (if available)

#### 4. Output Parser
- **Component**: Output Parser
- **Type**: JSON Parser
- **Connect**: LLM output → Parser input

#### 5. Response Output
- **Component**: Chat Output
- **Output Key**: `assistant_response`

### Step 3: Add Validation Logic

Create a Custom Component for BS7671 validation:

```python
from langflow import CustomComponent
from langflow.field_typing import Data
import json

class BS7671Validator(CustomComponent):
    display_name = "BS7671 Validator"
    description = "Validates electrical values against BS7671 standards"
    
    def build(self, data: Data) -> Data:
        # Maximum Zs values for common MCBs at 230V
        zs_limits = {
            "6A_B": 7.67,
            "10A_B": 4.60,
            "16A_B": 2.87,
            "20A_B": 2.30,
            "32A_B": 1.44,
            "40A_B": 1.15,
            "6A_C": 3.83,
            "10A_C": 2.30,
            "16A_C": 1.44,
            "20A_C": 1.15,
            "32A_C": 0.72,
            "6A_D": 1.92,
            "10A_D": 1.15,
            "16A_D": 0.72,
            "20A_D": 0.57,
            "32A_D": 0.36
        }
        
        # Parse the input data
        parsed = json.loads(data.text) if isinstance(data.text, str) else data.text
        entities = parsed.get("entities", {})
        
        validation_results = {"valid": True, "errors": [], "warnings": []}
        
        # Check Zs values
        if "zs_value" in entities:
            zs = float(entities["zs_value"])
            device_key = entities.get("device_key", "32A_B")  # default
            
            if device_key in zs_limits:
                max_zs = zs_limits[device_key]
                if zs > max_zs:
                    validation_results["valid"] = False
                    validation_results["errors"].append(
                        f"Zs value {zs}Ω exceeds maximum {max_zs}Ω for {device_key}"
                    )
                elif zs > max_zs * 0.8:  # 80% warning threshold
                    validation_results["warnings"].append(
                        f"Zs value {zs}Ω is close to maximum {max_zs}Ω"
                    )
        
        # Check RCD times
        if "rcd_time" in entities:
            rcd_time = float(entities["rcd_time"])
            if rcd_time > 40:  # 40ms limit for 30mA RCDs
                validation_results["valid"] = False
                validation_results["errors"].append(
                    f"RCD time {rcd_time}ms exceeds 40ms limit"
                )
        
        # Check insulation resistance
        if "insulation_resistance" in entities:
            ir = float(entities["insulation_resistance"])
            if ir < 1.0:  # Minimum 1MΩ
                validation_results["valid"] = False
                validation_results["errors"].append(
                    f"Insulation resistance {ir}MΩ below 1MΩ minimum"
                )
        
        # Add validation results to output
        parsed["validation"] = validation_results
        
        return Data(text=json.dumps(parsed))
```

### Step 4: Add Memory for Context

Add a Memory component to maintain conversation context:
- **Component**: ConversationBufferMemory
- **Settings**:
  - Memory Key: `chat_history`
  - Return messages: True
  - Max tokens: 2000

### Step 5: Create Helper Flows

#### A. Entity Extraction Flow
For better entity extraction, create a dedicated sub-flow:

```
[Input] → [Entity Extraction Prompt] → [LLM] → [Parser] → [Output]
```

Entity Extraction Prompt:
```
Extract electrical data from: "{text}"

Look for:
- Names (client, occupier)
- Addresses
- Circuit descriptions
- Test values (Zs, Ze, R1+R2, IR)
- Device details (MCB ratings, types)
- RCD times

Output as JSON:
{{
  "client_name": "...",
  "address": "...",
  "circuits": [...],
  "test_values": {{...}},
  "devices": [...] 
}}
```

#### B. Next Step Suggester
Create a flow that suggests the next field to fill:

```python
def suggest_next_field(certificate_type, completed_fields):
    field_order = {
        "EIC": [
            "client_name",
            "installation_address",
            "installation_type",
            "number_of_circuits",
            "main_switch_rating",
            "earthing_arrangement",
            "ze_value",
            # ... etc
        ]
    }
    
    for field in field_order.get(certificate_type, []):
        if field not in completed_fields:
            return field
    return None
```

### Step 6: Test Your Flow

Test with these example inputs:

1. **Basic Test**:
   ```json
   {
     "user_message": "Hello, I need to create a new EIC",
     "certificate_type": "EIC",
     "current_section": "start",
     "session_id": "test-123",
     "previous_values": {}
   }
   ```

2. **Data Entry Test**:
   ```json
   {
     "user_message": "Client name is John Smith at 42 High Street",
     "certificate_type": "EIC",
     "current_section": "client_details",
     "session_id": "test-123",
     "previous_values": {}
   }
   ```

3. **Technical Value Test**:
   ```json
   {
     "user_message": "Zs for circuit 1 is 1.2 ohms",
     "certificate_type": "EIC", 
     "current_section": "test_results",
     "session_id": "test-123",
     "previous_values": {"circuit_1_device": "32A_B"}
   }
   ```

### Step 7: Connect to Your App

Your app is already set up to communicate with this flow. The `langflowService.ts` will send requests in the format expected by your flow.

### Step 8: Iterative Improvements

Once basic flow works, add:

1. **Better Entity Recognition**
   - Add regex patterns for UK postcodes
   - Circuit number extraction
   - Multi-value extraction (e.g., "circuits 1 to 5 are all lighting")

2. **Smarter Validation**
   - Cable size validation
   - Diversity calculations
   - Maximum demand checks

3. **Context Awareness**
   - Remember installation type for relevant suggestions
   - Adjust validation based on property type
   - Learn from corrections

### Common Issues & Solutions

1. **"Invalid JSON" errors**
   - Add JSON validation component after LLM
   - Use fallback to extract text response

2. **Missing context**
   - Ensure memory component is connected
   - Pass session_id consistently

3. **Slow responses**
   - Use gpt-3.5-turbo for testing
   - Enable streaming if supported

4. **Wrong entity extraction**
   - Improve prompt with examples
   - Add custom regex patterns

### Next Steps

1. Start with this basic flow
2. Test with real certificate scenarios
3. Add image processing when basic flow works
4. Expand to other certificate types
5. Add advanced features based on user feedback

Remember: Start simple, test often, and build incrementally!