# ElectricalCertAI - Implementation Roadmap
*Using BMAD Brownfield Development Methodology*

## 🎯 Project Goal
Complete the LiveKit voice agent integration to enable hands-free certificate editing for UK electricians.

---

## 📦 Story 1: Token Generation Server
**Status**: 🔴 Not Started  
**Effort**: 2 hours  
**Priority**: CRITICAL - Blocking all voice features

### User Story
As an electrician, I want to connect to the voice assistant, so that I can edit certificates hands-free.

### Acceptance Criteria
- [ ] Node.js server running on port 5001
- [ ] `/api/getToken` endpoint returns valid JWT
- [ ] CORS configured for localhost:5173
- [ ] Health check endpoint working
- [ ] Environment variables properly loaded

### Technical Implementation
```javascript
// server/token-server.js
const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
// Implementation details...
```

### Integration Points
- Reads: `.env.local` for LiveKit credentials
- Connects: LiveKit cloud service
- Used by: React LiveKitVoiceAssistant component

---

## 📦 Story 2: React LiveKit Components
**Status**: 🔴 Not Started  
**Effort**: 2 hours  
**Priority**: HIGH

### User Story
As an electrician, I want to see visual feedback when speaking, so I know the assistant is listening.

### Acceptance Criteria
- [ ] @livekit/components-react installed
- [ ] LiveKitRoom component integrated
- [ ] Audio visualizer working
- [ ] Connection status displayed
- [ ] Microphone permissions handled

### Technical Implementation
```bash
npm install @livekit/components-react @livekit/components-styles livekit-client
```

### Integration Points
- Imports: LiveKit React components
- Connects: Token server (Story 1)
- Updates: LiveKitVoiceAssistant.tsx

---

## 📦 Story 3: Certificate Field Updates
**Status**: 🟡 Partially Complete  
**Effort**: 3 hours  
**Priority**: HIGH

### User Story
As an electrician, I want to say "Circuit 1 R1+R2 0.25", and have the field update automatically.

### Acceptance Criteria
- [ ] Voice commands mapped to form fields
- [ ] Field updates reflect in UI immediately
- [ ] Validation applied to voice inputs
- [ ] Confirmation feedback provided
- [ ] Support for all certificate types

### Technical Implementation
- Enhance: `voiceFieldUpdateService.ts`
- Connect: Python agent function calling
- Update: Certificate editor integration

### Integration Points
- Reads: Certificate data structure
- Updates: Form field values
- Validates: BS 7671 compliance

---

## 📦 Story 4: MCP Langflow Placeholder
**Status**: 🔴 Not Started  
**Effort**: 1 hour  
**Priority**: MEDIUM

### User Story
As a developer, I want a placeholder for Langflow integration, so that advanced AI features can be added later.

### Acceptance Criteria
- [ ] MCP client interface created
- [ ] Langflow service placeholder
- [ ] Tool registration system
- [ ] Context management structure
- [ ] Documentation for integration

### Technical Implementation
```typescript
// services/mcpLangflowService.ts
interface MCPLangflowService {
  connect(): Promise<void>;
  registerTools(): void;
  processMessage(): Promise<Response>;
}
```

### Integration Points
- Future: Langflow API
- Enhances: Voice agent intelligence
- Extends: MCP protocol

---

## 🚀 Execution Plan

### Week 1: Core Infrastructure
**Monday-Tuesday**
- [ ] Morning: Setup token server (Story 1)
- [ ] Afternoon: Test token generation
- [ ] Evening: Deploy to development

**Wednesday-Thursday**
- [ ] Morning: Install LiveKit components (Story 2)
- [ ] Afternoon: Integrate with UI
- [ ] Evening: Test WebRTC connection

### Week 2: Field Integration
**Monday-Wednesday**
- [ ] Implement field mapping (Story 3)
- [ ] Test with sample certificates
- [ ] Validate BS 7671 compliance

**Thursday-Friday**
- [ ] Create MCP placeholder (Story 4)
- [ ] Document integration points
- [ ] Prepare for Langflow

---

## 🧪 Testing Checklist

### Story 1: Token Server
- [ ] Token generation works
- [ ] CORS headers correct
- [ ] Environment variables loaded
- [ ] Error handling tested

### Story 2: React Components
- [ ] Component renders
- [ ] Microphone permissions
- [ ] Connection established
- [ ] Disconnect handled

### Story 3: Field Updates
- [ ] Voice commands recognized
- [ ] Fields update correctly
- [ ] Validation works
- [ ] All certificate types

### Story 4: MCP Placeholder
- [ ] Interface defined
- [ ] Placeholder methods
- [ ] Documentation complete

---

## 📊 Success Metrics
- ✅ Voice assistant connects in < 3 seconds
- ✅ Field updates with < 500ms latency
- ✅ 95% accuracy on field recognition
- ✅ Support for all 28 certificate types
- ✅ No regression in existing features

---

## 🔄 Rollback Plan
Each story can be rolled back independently:
1. Token server: Stop server, revert to manual testing
2. React components: Remove package, use fallback UI
3. Field updates: Disable voice commands
4. MCP placeholder: No impact on current functionality

---

## 📝 Notes
- Focus on LiveKit integration first
- MCP/Langflow is future enhancement
- Maintain backward compatibility
- Test with real electricians if possible