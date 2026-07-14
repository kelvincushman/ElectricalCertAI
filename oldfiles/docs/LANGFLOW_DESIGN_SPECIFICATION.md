# Langflow Design Specification for ElectricalCertAI

## Overview
This document outlines the complete Langflow design for the ElectricalCertAI system based on the project requirements. The AI brain will handle voice commands, guide certificate completion, validate data, and integrate with image recognition.

## Core Flow Architecture

### 1. Master Router Flow
The main entry point that routes requests to appropriate sub-flows.

```
Input Structure:
{
  "message": "user voice command or text",
  "context": {
    "certificateType": "EIC|EICR|MWC|etc",
    "currentSection": "client_details|circuits|test_results|etc",
    "sessionId": "unique-session-id",
    "previousValues": {...},
    "imageData": "base64 image if applicable"
  }
}
```

### 2. Certificate-Specific Flows

#### A. EIC Flow (Electrical Installation Certificate)
Handles the complete EIC workflow with these sections:
- Client Details Collection
- Installation Details
- Distribution Board Mapping
- Circuit Details Entry
- Test Results Recording
- Compliance Verification
- Certificate Generation

#### B. EICR Flow (Condition Report)
Specialized for inspection reports:
- Property Details
- Extent and Limitations
- Observations and Fault Codes
- Circuit Inspection Results
- Risk Assessment
- Recommendations

#### C. MWC Flow (Minor Works)
Simplified flow for small jobs:
- Client and Location
- Work Description
- Circuit Alterations
- Test Results
- Declaration

## Detailed Component Design

### 1. Input Processing Layer

#### Voice Command Parser
```python
# Custom component logic
def parse_voice_command(input_text, context):
    """
    Extracts intent and entities from voice commands
    """
    patterns = {
        "client_name": r"client (?:name )?is (.+)",
        "address": r"address is (.+)",
        "circuit_description": r"circuit (\d+) is (.+)",
        "test_value": r"(zs|ze|r1\+r2) (?:value )?is ([\d.]+)",
        "mcb_details": r"mcb (?:is )?(\d+) amp type ([BCD])",
        "rcd_time": r"rcd (?:time )?is ([\d.]+) (?:ms|milliseconds)"
    }
    
    intent = classify_intent(input_text)
    entities = extract_entities(input_text, patterns)
    
    return {
        "intent": intent,
        "entities": entities,
        "original_text": input_text
    }
```

#### Intent Classification
- **data_entry**: Entering specific values
- **navigation**: Moving between sections
- **query**: Asking questions
- **validation**: Checking compliance
- **image_capture**: Photo-related commands
- **correction**: Fixing mistakes

### 2. Validation Engine

#### BS7671 Compliance Validator
```python
def validate_electrical_values(field, value, context):
    """
    Validates electrical measurements against BS7671
    """
    validations = {
        "zs": {
            "32A_TypeB": {"max": 1.37},
            "32A_TypeC": {"max": 0.68},
            "20A_TypeB": {"max": 2.19},
            "6A_TypeB": {"max": 7.28}
        },
        "insulation_resistance": {"min": 1.0},  # MΩ
        "rcd_time": {
            "30mA": {"max": 40},  # ms
            "100mA": {"max": 40},
            "300mA": {"max": 40}
        }
    }
    
    # Get device details from context
    device_type = context.get("device_type")
    rating = context.get("rating")
    
    # Apply validation rules
    if field == "zs":
        key = f"{rating}A_Type{device_type}"
        max_value = validations["zs"].get(key, {}).get("max")
        if max_value and float(value) > max_value:
            return {
                "valid": False,
                "error": f"Zs value {value}Ω exceeds maximum {max_value}Ω for {rating}A Type {device_type} MCB"
            }
    
    return {"valid": True}
```

### 3. Intelligent Response Generation

#### Sparky Personality System Prompt
```
You are Sparky, a friendly and knowledgeable UK electrical assistant. You have 30+ years of experience and deep knowledge of BS7671 IET Wiring Regulations.

Your personality:
- Professional but approachable
- Clear and concise in technical explanations
- Safety-conscious
- Encouraging and supportive
- Uses electrical terminology correctly

When responding:
1. Acknowledge what the user said
2. Confirm any data extracted
3. Provide the next logical step
4. Offer relevant tips or warnings
5. Keep responses under 3 sentences when possible

Example responses:
- "Got it! I've recorded John Smith as the client. Now, what's the installation address?"
- "Perfect! Zs value of 0.95Ω recorded for circuit 1. That's well within limits for a 32A Type B MCB. Ready for circuit 2?"
- "I see an issue - that Zs value of 1.5Ω exceeds the maximum 1.37Ω for a 32A Type B. You might want to investigate the circuit."
```

### 4. Circuit Board Image Analysis Integration

#### Photo Processing Flow
```python
def process_distribution_board_image(image_base64, context):
    """
    Integrates with Gemini Vision API for component recognition
    """
    # Send to Gemini for analysis
    components = analyze_image(image_base64)
    
    # Structure the results
    return {
        "circuits": [
            {
                "number": 1,
                "device_type": "MCB",
                "rating": "32A",
                "type": "B",
                "manufacturer": "Schneider",
                "confidence": 0.95
            }
        ],
        "main_switch": {
            "rating": "100A",
            "type": "Isolator"
        },
        "rcd_protection": {
            "present": True,
            "rating": "63A",
            "sensitivity": "30mA"
        }
    }
```

### 5. Workflow State Management

#### Session Context Manager
```python
class CertificateSession:
    def __init__(self, session_id, certificate_type):
        self.session_id = session_id
        self.certificate_type = certificate_type
        self.current_section = "initialization"
        self.data = {}
        self.validation_errors = []
        self.progress = 0
        
    def update_field(self, field, value):
        # Update data and track progress
        self.data[field] = value
        self.calculate_progress()
        
    def next_required_field(self):
        # Intelligent field suggestion based on certificate type
        required_fields = CERTIFICATE_SCHEMAS[self.certificate_type]
        for field in required_fields:
            if field not in self.data:
                return field
        return None
```

## Langflow Implementation Steps

### Step 1: Create Base Components

1. **Main Router Flow**
   ```
   [Chat Input] → [Intent Classifier] → [Router]
                                           ↓
                    [EIC Flow] [EICR Flow] [MWC Flow] [Query Handler]
   ```

2. **Shared Components Library**
   - BS7671 Validator
   - Entity Extractor
   - Response Formatter
   - Session Manager

### Step 2: Build Certificate Flows

Each certificate type needs:
1. Schema definition component
2. Section navigation logic
3. Field validation rules
4. Progress tracking
5. Completion checker

### Step 3: Integrate Specialized Features

1. **Voice Processing Pipeline**
   ```
   [Voice Input] → [STT] → [Command Parser] → [Entity Extraction] → [Action Handler]
   ```

2. **Image Analysis Pipeline**
   ```
   [Image Input] → [Gemini Vision] → [Component Parser] → [Validation] → [Confirmation]
   ```

### Step 4: Response Generation

Combine outputs into structured responses:
```json
{
  "response": "Sparky's conversational response",
  "action": "update_fields|navigate|capture_image|validate",
  "data": {
    "fields": {
      "client_name": "John Smith",
      "installation_address": "42 High Street"
    }
  },
  "validation": {
    "valid": true,
    "warnings": []
  },
  "next_step": {
    "section": "circuits",
    "field": "circuit_1_description",
    "prompt": "What's the description for circuit 1?"
  },
  "progress": 35
}
```

## Testing Scenarios

### 1. Basic Data Entry
- "Client name is John Smith"
- "Installation address is 42 High Street, London"
- "Circuit 1 is kitchen sockets"

### 2. Technical Values
- "Zs value is 0.95 ohms"
- "RCD time is 28 milliseconds"
- "Insulation resistance is 200 megohms"

### 3. Complex Commands
- "32 amp type B MCB for circuit 1"
- "Main switch is 100 amp isolator"
- "Ze measured at 0.35 ohms TN-C-S system"

### 4. Navigation
- "Go to test results"
- "Start new EICR"
- "Review circuit details"

### 5. Corrections
- "Actually, that should be 1.2 ohms"
- "Change client name to Jane Smith"
- "Delete circuit 5"

## Performance Optimization

1. **Caching Strategy**
   - Cache BS7671 lookup tables
   - Store common responses
   - Remember user preferences

2. **Streaming Responses**
   - Stream Sparky's responses for better UX
   - Progressive field validation
   - Real-time progress updates

3. **Error Recovery**
   - Graceful handling of unclear commands
   - Clarification prompts
   - Undo/redo functionality

## Security Considerations

1. **Data Protection**
   - Encrypt sensitive client data
   - Secure session management
   - Audit trail for compliance

2. **Input Validation**
   - Sanitize all inputs
   - Prevent injection attacks
   - Validate file uploads

## Next Steps

1. Build the Main Router Flow in Langflow
2. Create the BS7671 validation component
3. Implement the EIC flow as the first certificate type
4. Test with real electrician scenarios
5. Add remaining certificate types
6. Optimize based on user feedback

This design provides a comprehensive AI brain that understands electrical context, guides users efficiently, and ensures compliance with UK electrical standards.