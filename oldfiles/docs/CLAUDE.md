# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Core Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Database Setup
```bash
# Initial database setup
./setup-supabase.sh

# Run database migrations
node setup-database.js

# Apply Electraform fields migration
node scripts/apply-electraform-fields.js

# Apply boards and circuits migration
node scripts/apply-boards-circuits-migration.js
```

### Environment Setup
Before running the application, copy the environment template and configure API keys:
```bash
cp .env.example .env.local
```

Required environment variables:
- `VITE_GEMINI_API_KEY` - Google Gemini AI API key
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key (Places API must be enabled)
- `VITE_RESEMBLE_API_KEY` - Resemble AI API key for voice synthesis
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key for payments
- `VITE_LANGFLOW_API_URL` - Langflow API endpoint (required for Chatterbox intelligence)

Note: All client-side environment variables must be prefixed with `VITE_` for Vite to expose them.

## Architecture Overview

This is a React TypeScript application for electrical certification management with AI-powered features, built for UK electricians to create BS 7671 compliant certificates.

### Key Architecture Patterns

1. **Service Layer Pattern**: All external integrations are encapsulated in dedicated service files under `/services/`:
   - `supabaseClient.ts` - Database and authentication
   - `geminiService.ts` - Google Gemini AI integration
   - `resembleService.ts` - Resemble AI voice synthesis and streaming
   - `stripeService.ts` - Payment processing
   - `langflowService.ts` - Langflow AI workflow integration (powers Chatterbox intelligence)
   - `certificateService.ts` - Certificate CRUD operations
   - `creditService.ts` - Credit system management

2. **Component Organization**:
   - `/components/` - Feature-specific components
   - `/components/common/` - Shared components (InspectionPage, ImageUpload, PlacesAutocomplete)
   - `/components/certificate-sections/` - Certificate form sections
   - `/components/form-inputs/` - Specialized form inputs (HierarchicalDropdown, CascadingDropdowns)
   - `/pages/` - Route-level components

3. **Certificate System**: 
   - Supports 28 different certificate types (EIC, EICR, MEIWC, etc.)
   - Schema definitions in `certificateSchemas.ts` using Google Gemini schema format
   - Section definitions in `certificateSections.ts` and `certificateSectionsElectraform.ts`
   - Certificate-specific components in `/components/certificates/`

4. **Electraform Integration**:
   - Enhanced UI components with `Electraform` suffix maintain compatibility with existing system
   - Styles in `ElectraformStyles.css`
   - Hierarchical dropdown system for circuit details and observations

### AI Integration Architecture

The application integrates multiple AI services:

1. **Google Gemini AI** (`geminiService.ts`):
   - Image Analysis: `PhotoProcessor.tsx` analyzes electrical board photos
   - Video Processing: `VideoProcessor.tsx` provides real-time circuit breaker detection
   - Interactive Chat: `InteractiveChatSection.tsx` for conversational data collection
   - Knowledge Base: `AskSparky.tsx` AI assistant for electrical knowledge queries
   - Compliance Checking: `ComplianceChecker.tsx` validates against BS 7671

2. **Voice Interaction**:
   - `ResembleVoiceAssistant.tsx` - Main voice assistant using Resemble AI
   - Speech recognition via Web Speech API
   - Resemble AI for natural voice synthesis with streaming support
   - Integration with Langflow for conversational intelligence

3. **Langflow Integration** (required for Chatterbox):
   - Powers the conversational AI intelligence
   - Processes user speech and extracts form field updates
   - API integration via `langflowService.ts`
   - MCP (Model Context Protocol) support for enhanced context awareness

### Database Structure

Uses Supabase with Row Level Security (RLS):

**Main Tables:**
- `certificates` - Certificate data with JSON fields for sections
- `users` - User authentication and profiles  
- `user_profiles` - Extended user information
- `companies` - Company details for certificates
- `engineers` - Engineer information and signatures
- `test_instruments` - Testing equipment records
- `credit_transactions` - Credit purchase and usage history
- `boards`, `circuits` - Electrical board and circuit data

**Key Migrations:**
- Credit system tables and functions
- Electraform-specific fields
- Boards and circuits management

### Payment & Credit System

- Stripe integration for credit purchases
- Credit-based certificate generation
- Edge functions for secure payment processing:
  - `create-checkout-session` - Initiates Stripe checkout
  - `handle-payment-success` - Processes successful payments
  - `stripe-webhook` - Handles Stripe webhooks

### State Management

Currently uses React's built-in state management (useState, useContext). The application follows a props-drilling pattern with local component state.

## Important Conventions

1. **Import Paths**: Use relative imports for local modules
2. **Component Naming**: 
   - PascalCase for components
   - `*Electraform` suffix for enhanced Electraform-compatible components
   - camelCase for utilities and services
3. **Service Methods**: Async/await pattern for all external API calls
4. **Error Handling**: Services throw errors that components catch and display via alerts or inline messages
5. **Type Definitions**: 
   - Global types in `types.ts`
   - Certificate-specific types in `types/certificates.ts`
   - Service-specific interfaces defined inline
6. **File Structure**: Components have accompanying CSS files with matching names

## Testing

No test framework is currently configured. The codebase includes several test components:
- `TestDemo.tsx` - Demo mode testing
- `ConnectionTest.tsx` - Supabase connection testing
- `TestCreditDeduction.tsx` - Credit system testing
- Various test scripts in root directory for API testing

## Security Considerations

- API keys managed through environment variables with `VITE_` prefix
- Supabase Row Level Security (RLS) policies required
- Authentication required with demo mode option available
- Stripe webhook signature verification
- Sensitive operations handled via Supabase edge functions

## British Standards Compliance

The application is built specifically for UK electrical standards:
- BS 7671 IET Wiring Regulations compliance
- UK-specific address formatting via `UKAddressFormatter.tsx`
- British Standards data in `/data/britishStandards.ts`
- Circuit templates and observations follow UK regulations

## Resemble AI & Chatterbox Voice Assistant Setup

### Resemble AI Configuration

1. **Get Resemble AI API Key**:
   - Sign up at https://resemble.ai
   - Get your API key from the dashboard
   - Add to `.env.local`:
     ```
     VITE_RESEMBLE_API_KEY=your_resemble_api_key
     ```

2. **Voice Setup**:
   - Create or select voices in Resemble dashboard
   - The assistant will load available voices automatically
   - Supports real-time streaming for natural conversation

### Langflow MCP Integration

The Chatterbox voice assistant requires Langflow for conversational intelligence:

1. **Langflow Setup**:
   - Deploy a Langflow instance or use cloud version
   - Create a flow for electrical certificate form extraction
   - Configure the flow to handle:
     - User speech transcription analysis
     - Field extraction from natural language
     - Context-aware responses
     - BS 7671 compliance checking

2. **MCP Configuration**:
   - Install Langflow MCP provider
   - Configure in Claude Code settings
   - The MCP provides enhanced context awareness for form filling

3. **Environment Setup**:
   ```
   VITE_LANGFLOW_API_URL=your_langflow_endpoint
   ```

4. **Integration Features**:
   - Real-time speech-to-form field mapping
   - Context-aware suggestions
   - Multi-turn conversations
   - Form validation and compliance checking