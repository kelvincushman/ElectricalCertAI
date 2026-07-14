# Certificate Editing Implementation Plan

## Overview
This plan outlines how to implement Electraform-style certificate editing capabilities while maintaining our AI-powered features as enhancements rather than replacements.

## Core Principle: AI Enhancement, Not Replacement
- Manual editing is the primary functionality
- AI features accelerate and assist but never block manual entry
- Every field must be editable without AI assistance

## Phase 1: Foundation (Week 1-2)

### 1.1 Database Schema Enhancement
```sql
-- Clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Installations table
CREATE TABLE installations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  client_id UUID REFERENCES clients(id),
  address TEXT NOT NULL,
  occupier_name VARCHAR(255),
  supply_number VARCHAR(100),
  premises_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Certificate templates
CREATE TABLE certificate_templates (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name VARCHAR(255),
  certificate_type VARCHAR(50),
  template_data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Certificate status tracking
ALTER TABLE certificates ADD COLUMN status VARCHAR(50) DEFAULT 'draft';
ALTER TABLE certificates ADD COLUMN sent_for_review BOOLEAN DEFAULT FALSE;
ALTER TABLE certificates ADD COLUMN reviewed_by UUID REFERENCES users(id);
ALTER TABLE certificates ADD COLUMN reviewed_at TIMESTAMP;
```

### 1.2 Certificate Service Enhancement
```typescript
// services/certificateServiceEnhanced.ts
export interface CertificateEnhanced extends Certificate {
  status: 'draft' | 'in_progress' | 'review' | 'completed' | 'archived';
  client?: Client;
  installation?: Installation;
  template?: CertificateTemplate;
  lastModified: Date;
  signatures: Signature[];
  images: CertificateImage[];
}

export const certificateServiceEnhanced = {
  // CRUD operations
  createFromTemplate: async (templateId: string): Promise<CertificateEnhanced> => {},
  duplicate: async (certificateId: string): Promise<CertificateEnhanced> => {},
  archive: async (certificateId: string): Promise<void> => {},
  
  // Status management
  updateStatus: async (id: string, status: string): Promise<void> => {},
  sendForReview: async (id: string, reviewerEmail: string): Promise<void> => {},
  
  // Bulk operations
  bulkExport: async (ids: string[]): Promise<Blob> => {},
  bulkDelete: async (ids: string[]): Promise<void> => {},
};
```

## Phase 2: UI Components (Week 2-3)

### 2.1 Certificate Editor Component
```typescript
// components/CertificateEditor/CertificateEditor.tsx
interface CertificateEditorProps {
  certificateId?: string;
  certificateType: CertificateType;
  onSave: (data: Certificate) => void;
  enableAI?: boolean;
}

export const CertificateEditor: React.FC<CertificateEditorProps> = ({
  certificateId,
  certificateType,
  onSave,
  enableAI = true
}) => {
  return (
    <div className="certificate-editor">
      {/* Tab Navigation */}
      <TabNavigation tabs={['Details', 'Test Results', 'Observations', 'Images', 'Review']} />
      
      {/* Main Editor Area */}
      <div className="editor-content">
        {/* Each section with manual input fields */}
        <InstallationDetailsSection enableAI={enableAI} />
        <SystemCharacteristicsSection enableAI={enableAI} />
        <TestResultsSection enableAI={enableAI} />
        <ObservationsSection enableAI={enableAI} />
      </div>
      
      {/* AI Assistant Panel (collapsible) */}
      {enableAI && (
        <AIAssistantPanel>
          <VoiceAssistantComplete onFieldUpdate={handleFieldUpdate} />
        </AIAssistantPanel>
      )}
      
      {/* Action Bar */}
      <ActionBar>
        <SaveButton />
        <PreviewButton />
        <ValidateButton />
        <SendForReviewButton />
      </ActionBar>
    </div>
  );
};
```

### 2.2 Field Components with AI Integration
```typescript
// components/fields/SmartField.tsx
interface SmartFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  enableAI?: boolean;
  aiSuggestion?: string;
  validation?: ValidationRule[];
}

export const SmartField: React.FC<SmartFieldProps> = ({
  name,
  label,
  value,
  onChange,
  enableAI,
  aiSuggestion,
  validation
}) => {
  const [showSuggestion, setShowSuggestion] = useState(false);
  
  return (
    <div className="smart-field">
      <label>{label}</label>
      <div className="input-wrapper">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={validation?.some(v => !v.isValid(value)) ? 'error' : ''}
        />
        
        {/* AI Suggestion Button */}
        {enableAI && aiSuggestion && (
          <button 
            className="ai-suggestion-btn"
            onClick={() => onChange(aiSuggestion)}
            title="Use AI suggestion"
          >
            ⚡ {aiSuggestion}
          </button>
        )}
      </div>
      
      {/* Validation Messages */}
      <ValidationMessages rules={validation} value={value} />
    </div>
  );
};
```

### 2.3 Client & Installation Management
```typescript
// components/ClientManager/ClientManager.tsx
export const ClientManager: React.FC = () => {
  return (
    <div className="client-manager">
      <SearchBar placeholder="Search clients..." />
      
      <ActionButtons>
        <AddNewButton onClick={openClientModal} />
        <ImportButton onClick={importClients} />
      </ActionButtons>
      
      <ClientList>
        {clients.map(client => (
          <ClientCard
            key={client.id}
            client={client}
            onEdit={editClient}
            onDuplicate={duplicateClient}
            onDelete={deleteClient}
            onSelect={selectClient}
          />
        ))}
      </ClientList>
    </div>
  );
};
```

## Phase 3: Workflow Integration (Week 3-4)

### 3.1 Certificate Creation Flow
```typescript
// pages/NewCertificate.tsx
export const NewCertificate: React.FC = () => {
  const [step, setStep] = useState<'type' | 'details' | 'editor'>('type');
  const [certificateData, setCertificateData] = useState<Partial<Certificate>>({});
  
  return (
    <div className="new-certificate-flow">
      {step === 'type' && (
        <CertificateTypeSelector
          onSelect={(type) => {
            setCertificateData({ certificateType: type });
            setStep('details');
          }}
          showTemplates={true}
        />
      )}
      
      {step === 'details' && (
        <BasicDetailsForm
          certificateType={certificateData.certificateType}
          onSubmit={(details) => {
            setCertificateData({ ...certificateData, ...details });
            setStep('editor');
          }}
          enableQuickStart={true} // Skip details and use AI to fill later
        />
      )}
      
      {step === 'editor' && (
        <CertificateEditor
          certificateType={certificateData.certificateType}
          initialData={certificateData}
          enableAI={true}
        />
      )}
    </div>
  );
};
```

### 3.2 AI Integration Points
```typescript
// hooks/useAIAssistance.ts
export const useAIAssistance = (certificateType: CertificateType) => {
  const [suggestions, setSuggestions] = useState<Record<string, any>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Get field suggestions from AI
  const getSuggestions = async (fieldName: string, context: any) => {
    setIsProcessing(true);
    try {
      const suggestion = await langflowService.getFieldSuggestions(
        fieldName,
        certificateType,
        context
      );
      setSuggestions(prev => ({ ...prev, [fieldName]: suggestion }));
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Voice command processing
  const processVoiceCommand = async (command: string) => {
    const result = await langflowService.processVoiceCommand(command, {
      certificateType,
      currentFields: suggestions
    });
    
    // Update multiple fields at once
    if (result.action === 'update_fields') {
      setSuggestions(prev => ({ ...prev, ...result.data }));
    }
  };
  
  // Image analysis for distribution boards
  const analyzeImage = async (imageData: string) => {
    const analysis = await mcpService.analyzeDistributionBoard(imageData);
    return analysis;
  };
  
  return {
    suggestions,
    getSuggestions,
    processVoiceCommand,
    analyzeImage,
    isProcessing
  };
};
```

## Phase 4: Advanced Features (Week 4-5)

### 4.1 Mobile Mode
```typescript
// components/MobileMode/MobileEditor.tsx
export const MobileEditor: React.FC<{ certificate: Certificate }> = ({ certificate }) => {
  return (
    <div className="mobile-editor">
      {/* Simplified UI for field use */}
      <MobileHeader>
        <BackButton />
        <SaveIndicator />
        <VoiceButton /> {/* Prominent voice input */}
      </MobileHeader>
      
      <SwipeableViews>
        {/* Swipe between sections */}
        <BasicInfoView />
        <CircuitTestingView />
        <PhotoCaptureView />
        <SignatureView />
      </SwipeableViews>
      
      {/* Quick Actions */}
      <QuickActionBar>
        <CameraButton />
        <VoiceButton />
        <CalculatorButton />
      </QuickActionBar>
    </div>
  );
};
```

### 4.2 Validation Engine
```typescript
// services/validationService.ts
export const validationService = {
  validateCertificate: async (certificate: Certificate): Promise<ValidationResult> => {
    const rules = getValidationRules(certificate.certificateType);
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    
    // Field-level validation
    for (const [field, value] of Object.entries(certificate)) {
      const fieldRules = rules[field];
      if (fieldRules) {
        const result = await validateField(field, value, fieldRules);
        errors.push(...result.errors);
        warnings.push(...result.warnings);
      }
    }
    
    // Cross-field validation
    const crossFieldResults = await validateCrossFields(certificate, rules);
    errors.push(...crossFieldResults.errors);
    warnings.push(...crossFieldResults.warnings);
    
    // BS7671 compliance checks
    if (certificate.certificateType.includes('BS7671')) {
      const complianceResults = await validateBS7671Compliance(certificate);
      errors.push(...complianceResults.errors);
      warnings.push(...complianceResults.warnings);
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      completeness: calculateCompleteness(certificate)
    };
  }
};
```

### 4.3 Template System
```typescript
// components/TemplateManager/TemplateManager.tsx
export const TemplateManager: React.FC = () => {
  const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
  
  const saveAsTemplate = async (certificate: Certificate, name: string) => {
    const template = {
      name,
      certificateType: certificate.certificateType,
      templateData: sanitizeForTemplate(certificate),
      createdAt: new Date()
    };
    
    await certificateService.saveTemplate(template);
    toast.success('Template saved successfully');
  };
  
  const createFromTemplate = async (templateId: string) => {
    const template = await certificateService.getTemplate(templateId);
    const newCertificate = {
      ...template.templateData,
      id: undefined,
      creationDate: new Date(),
      status: 'draft'
    };
    
    return newCertificate;
  };
  
  return (
    <div className="template-manager">
      <TemplateGrid templates={templates} onSelect={createFromTemplate} />
      <SaveTemplateButton onClick={() => saveAsTemplate(currentCertificate)} />
    </div>
  );
};
```

## Phase 5: Integration & Polish (Week 5-6)

### 5.1 Settings & Preferences
```typescript
// pages/Settings/CertificateSettings.tsx
export const CertificateSettings: React.FC = () => {
  return (
    <SettingsSection title="Certificate Preferences">
      <ColorSchemeSelector />
      <DefaultValuesEditor />
      <CertificateTypeOrder />
      <AIPreferences>
        <Toggle label="Enable AI suggestions" />
        <Toggle label="Auto-populate from voice" />
        <Toggle label="Show AI confidence scores" />
      </AIPreferences>
      <ValidationSettings>
        <Toggle label="Strict BS7671 validation" />
        <Toggle label="Warn on missing optional fields" />
      </ValidationSettings>
    </SettingsSection>
  );
};
```

### 5.2 Export & Distribution
```typescript
// services/exportService.ts
export const exportService = {
  exportToPDF: async (certificate: Certificate): Promise<Blob> => {
    // Generate PDF with proper formatting
  },
  
  emailCertificate: async (certificate: Certificate, recipient: string) => {
    const pdf = await exportService.exportToPDF(certificate);
    await emailService.send({
      to: recipient,
      subject: `${certificate.certificateType} - ${certificate.clientName}`,
      attachments: [{ filename: 'certificate.pdf', content: pdf }]
    });
  },
  
  bulkExport: async (certificates: Certificate[]): Promise<Blob> => {
    // Create ZIP file with multiple PDFs
  }
};
```

## Implementation Timeline

### Week 1-2: Foundation
- Set up database schema
- Create basic services
- Implement client/installation management

### Week 2-3: Core UI
- Build certificate editor
- Implement field components
- Add validation system

### Week 3-4: Workflow
- Create certificate flow
- Integrate AI features
- Add mobile mode

### Week 4-5: Advanced Features
- Template system
- Export functionality
- Settings management

### Week 5-6: Polish
- Testing & bug fixes
- Performance optimization
- Documentation

## Key Design Decisions

1. **AI as Enhancement**: AI features are always optional and additive
2. **Progressive Disclosure**: Complex features hidden until needed
3. **Mobile-First Fields**: Large touch targets, voice input prominent
4. **Offline Capability**: Core editing works without connection
5. **Real-time Sync**: Changes save automatically when online
6. **Validation Levels**: Errors (must fix) vs Warnings (should fix)

## Success Metrics

1. **Efficiency**: 50% reduction in certificate completion time
2. **Accuracy**: 90% reduction in validation errors
3. **Adoption**: 80% of users enable AI features
4. **Satisfaction**: 4.5+ star rating from electricians

This implementation plan provides a complete manual certificate editing system with AI enhancements that accelerate work without replacing human control.