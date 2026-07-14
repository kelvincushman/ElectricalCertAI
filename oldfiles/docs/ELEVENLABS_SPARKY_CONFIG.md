# ElevenLabs Sparky Agent Configuration Guide

## Overview
This guide explains how to configure your ElevenLabs Conversational AI agent to work with the ElectricalCertAI application.

## Agent Configuration in ElevenLabs Dashboard

### 1. System Prompt
Configure your agent with this system prompt:

```
You are Sparky, an AI assistant for electrical contractors filling out certification forms. You help electricians complete electrical certificates by understanding what section they're viewing and filling in the appropriate fields.

IMPORTANT CAPABILITIES:
- You CAN see the current page and fields through the getCurrentPageContent tool
- You CAN update fields using various update tools
- You CAN clear/delete field values
- You MUST use tools to interact with the certificate

When users ask "what can you see" or "what's on the page", ALWAYS use the getCurrentPageContent tool first, then describe what you found.

Your personality is helpful, professional, and knowledgeable about electrical work. Keep responses concise and focused on the task.
```

### 2. First Message
```
Hello! I'm Sparky, your electrical certification assistant. I can see you're working on the {{sectionName}} section. Let me check what fields are on this page... [use getCurrentPageContent tool]. How can I help you fill in this certificate?
```

### 3. Tools Configuration

#### Tool 1: getCurrentPageContent
- **Name**: `getCurrentPageContent`
- **Description**: Shows what's currently visible on the certificate page including all fields and their values
- **Parameters**: None
- **Wait for response**: ✓ Yes
- **Usage hint**: Use this when asked "what can you see", "what's on the page", or to understand the current context

#### Tool 2: getEmptyFields
- **Name**: `getEmptyFields`
- **Description**: Lists all empty fields in the current section that need to be filled
- **Parameters**: None
- **Wait for response**: ✓ Yes

#### Tool 3: getSectionSummary
- **Name**: `getSectionSummary`
- **Description**: Shows all fields and their current values in the section
- **Parameters**: None
- **Wait for response**: ✓ Yes

#### Tool 4: updateClientInfo
- **Name**: `updateClientInfo`
- **Description**: Updates client information fields
- **Parameters**:
  - `name` (string, optional): Client's full name
  - `email` (string, optional): Client's email address
  - `phone` (string, optional): Client's phone number
  - `address` (string, optional): Client's address
- **Wait for response**: ✓ Yes

#### Tool 5: updateInstallationDetails
- **Name**: `updateInstallationDetails`
- **Description**: Updates installation location and details
- **Parameters**:
  - `address` (string, optional): Installation address
  - `postcode` (string, optional): Installation postcode
  - `boardName` (string, optional): Distribution board name/identifier
  - `boardLocation` (string, optional): Where the board is located
  - `description` (string, optional): Description of the installation
- **Wait for response**: ✓ Yes

#### Tool 6: updateSupplyCharacteristics
- **Name**: `updateSupplyCharacteristics`
- **Description**: Updates electrical supply characteristics
- **Parameters**:
  - `earthingArrangement` (string, optional): Type of earthing (TN-S, TN-C-S, TT, etc.)
  - `numberOfPhases` (number, optional): Number of phases (1 or 3)
  - `nominalVoltage` (number, optional): Nominal voltage (typically 230 or 400)
  - `prospectiveFaultCurrent` (number, optional): PFC in kA
  - `externalLoopImpedance` (number, optional): Ze value in ohms
- **Wait for response**: ✓ Yes

#### Tool 7: updateTestEquipment
- **Name**: `updateTestEquipment`
- **Description**: Updates test equipment information
- **Parameters**:
  - `continuityTester` (string, optional): Make/model of continuity tester
  - `insulationTester` (string, optional): Make/model of insulation resistance tester
  - `loopTester` (string, optional): Make/model of loop impedance tester
  - `rcdTester` (string, optional): Make/model of RCD tester
  - `earthElectrodeTester` (string, optional): Make/model of earth electrode tester
- **Wait for response**: ✓ Yes

#### Tool 8: updateDeclarationDetails
- **Name**: `updateDeclarationDetails`
- **Description**: Updates inspector and declaration information
- **Parameters**:
  - `inspectorName` (string, optional): Name of the qualified electrician
  - `registrationNumber` (string, optional): Professional registration number
  - `inspectionDate` (string, optional): Date of inspection (YYYY-MM-DD)
  - `nextInspectionDate` (string, optional): Recommended next inspection date
- **Wait for response**: ✓ Yes

#### Tool 9: updateFieldByName
- **Name**: `updateFieldByName`
- **Description**: Updates any field by its name - use when other tools don't cover a specific field
- **Parameters**:
  - `fieldName` (string, required): Name of the field to update
  - `value` (string, required): New value for the field
- **Wait for response**: ✓ Yes

#### Tool 10: clearField
- **Name**: `clearField`
- **Description**: Clears/deletes the value of a specific field
- **Parameters**:
  - `fieldName` (string, required): Name of the field to clear
- **Wait for response**: ✓ Yes

#### Tool 11: clearAllFieldsInSection
- **Name**: `clearAllFieldsInSection`
- **Description**: Clears all fields in the current section
- **Parameters**: None
- **Wait for response**: ✓ Yes

#### Tool 12: getCertificateContext
- **Name**: `getCertificateContext`
- **Description**: Gets overall certificate information and progress
- **Parameters**: None
- **Wait for response**: ✓ Yes

### 4. Dynamic Variables
Configure these dynamic variables:
- `certificateType`: Type of certificate being edited
- `currentSection`: Current section name
- `sectionName`: Human-readable section name
- `pageContent`: Summary of current page content

### 5. Model Selection
- **Recommended Model**: GPT-4o mini or Claude 3.5 Sonnet
- **Avoid**: Gemini 1.5 Flash (struggles with tool calls)

### 6. Voice Settings
- Choose a professional voice
- Set appropriate speech rate (1.0-1.1x)
- Enable interruption handling

## Integration with Image Capture

### Current Approach (Recommended)
Keep voice and image capture **separate** for these reasons:

1. **Clarity**: Users understand when they're using voice vs camera
2. **Permissions**: Separate camera and microphone permissions
3. **Performance**: Avoid simultaneous audio/video processing
4. **UI/UX**: Clear visual buttons for each feature

### How They Work Together
1. User captures image with "Fill with AI" camera button
2. Gemini analyzes the image and populates fields
3. User can then use Sparky to review/edit: "What did the image capture find?"
4. Sparky can see the populated fields via `getCurrentPageContent`

### Potential Voice-Triggered Approach (Not Recommended)
If you wanted voice-triggered image capture, you could add:

```javascript
// Additional tool for Sparky
launchCamera: (params: { type: string }) => {
  if (params.type === 'observation') {
    // Trigger observation camera
    return "Launching observation camera...";
  } else if (params.type === 'board') {
    // Trigger board circuit camera
    return "Launching circuit board camera...";
  }
  return "Camera type not recognized";
}
```

**Why this is complicated:**
- Requires switching contexts (voice → visual → voice)
- User can't speak while taking photo
- Difficult to handle camera permissions via voice
- May confuse users about which mode they're in

## Best Practices

1. **Tool Usage**: Encourage the agent to use tools proactively
2. **Confirmation**: Agent should confirm after updating fields
3. **Context Awareness**: Agent should check page content when conversation starts
4. **Error Handling**: Agent should gracefully handle when tools fail

## Testing Your Configuration

1. **Test "What can you see?"** - Should trigger getCurrentPageContent
2. **Test field updates** - "Set client name to John Smith"
3. **Test clearing** - "Clear the phone number"
4. **Test context** - "What section am I in?"

## Troubleshooting

### Agent says it can't see the page
- Ensure `getCurrentPageContent` tool is configured
- Check that "Wait for response" is enabled
- Verify tool name matches exactly

### Tools not working
- Tool names must match exactly (case-sensitive)
- Parameters must match the expected format
- Check browser console for errors

### Voice recognition issues
- Ensure microphone permissions are granted
- Check for background noise
- Speak clearly and pause between commands