# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Claude Code Agent System

This project uses a comprehensive agent system with specialized skills for different aspects of the codebase. Agents are defined in `.claude/agents/` with SKILL.md files.

### Available Agents

| Agent | Trigger Keywords | Purpose |
|-------|-----------------|---------|
| `certificate-skill` | EIC, EICR, MEIWC, BS7671, observation codes, Zs values | UK electrical certification expertise |
| `livekit-skill` | voice agent, LiveKit, WebRTC, speech-to-text | Voice assistant development |
| `expo-skill` | Expo, React Native, mobile, NativeWind | Cross-platform mobile development |
| `postgresql-skill` | database, PostgreSQL, RLS, tenant isolation | Database patterns and multi-tenancy |
| `stripe-skill` | subscription, payment, Stripe, billing | Subscription management |
| `express-skill` | API, routes, middleware, Express | Backend API development |
| `react-skill` | components, hooks, state, React | Frontend development |
| `nodejs-skill` | Node.js, async, streams, events | Node.js patterns |
| `security-vulnerability` | security, OWASP, authentication, XSS | Security auditing |
| `code-quality-completion` | quality, patterns, review, standards | Code quality enforcement |
| `senior-release-engineer` | release, deploy, production, readiness | Release readiness review |
| `qa-engineer-legacy` | testing, Jest, Playwright, coverage | Test strategy |
| `git-expert-legacy` | git, branch, merge, worktree | Git workflows |
| `doc-agent-legacy` | documentation, API docs, README | Documentation |

### Agent Invocation

Agents are automatically invoked when relevant keywords appear in the conversation. You can also explicitly request an agent:

```
"Use the certificate-skill agent to help with BS7671 compliance validation"
"Run the security-vulnerability agent to audit this endpoint"
"Use the senior-release-engineer agent for pre-deployment checks"
```

## Git Worktrees for Multi-Agent Development

This project supports parallel development using git worktrees, enabling multiple Claude instances to work simultaneously.

### Setup Worktrees
```bash
# Main development (current)
cd /home/ubuntu-server/dev/ElectricalCertAI

# Backend work
git worktree add ../electricalcert-backend feature/backend

# Frontend work
git worktree add ../electricalcert-frontend feature/frontend

# Agent/AI work
git worktree add ../electricalcert-agents feature/agents

# Mobile (Expo) work
git worktree add ../electricalcert-mobile feature/mobile
```

### Worktree Workflow
1. Create feature branch: `git checkout -b feature/new-feature`
2. Add worktree: `git worktree add ../electricalcert-<name> feature/new-feature`
3. Work in parallel with multiple Claude instances
4. Merge via PR to main branch
5. Remove worktree: `git worktree remove ../electricalcert-<name>`

### Branch Naming Convention
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Production fixes
- `refactor/*` - Code improvements
- `sprint/*` - Sprint-based work (e.g., `sprint/1-deepagents`)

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

**Backend Environment Variables (`.env`):**
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT token signing
- `JWT_REFRESH_SECRET` - Secret for refresh token signing
- `STRIPE_SECRET_KEY` - Stripe secret key (sk_...)
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret
- `STRIPE_STARTER_PRICE_ID` - Stripe price ID for Starter plan
- `STRIPE_PRO_PRICE_ID` - Stripe price ID for Pro plan
- `STRIPE_PRO_ADDON_PRICE_ID` - Stripe price ID for Pro user addon
- `STRIPE_COMPANY_PRICE_ID` - Stripe price ID for Company plan
- `OPENAI_API_KEY` - OpenAI API key for voice agent
- `DEEPGRAM_API_KEY` - Deepgram API key for STT
- `LIVEKIT_API_KEY` - LiveKit API key
- `LIVEKIT_API_SECRET` - LiveKit API secret

**Frontend Environment Variables (`.env.local`):**
- `VITE_API_URL` - Backend API URL (e.g., http://localhost:3001)
- `VITE_GEMINI_API_KEY` - Google Gemini AI API key
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key (Places API)
- `VITE_LIVEKIT_URL` - LiveKit WebSocket URL for voice agent
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key (pk_...)

Note: All client-side environment variables must be prefixed with `VITE_` for Vite to expose them.

## Architecture Overview

This is a React TypeScript application for electrical certification management with AI-powered features, built for UK electricians to create BS 7671 compliant certificates.

### Key Architecture Patterns

1. **Service Layer Pattern**: All external integrations are encapsulated in dedicated service files:

   **Backend (`backend/src/`):**
   - `db/index.ts` - PostgreSQL connection pool
   - `routes/auth.ts` - JWT authentication and signup/signin
   - `routes/certificates.ts` - Certificate CRUD operations
   - `routes/subscriptions.ts` - Stripe subscription management
   - `routes/payments.ts` - Checkout and payment processing
   - `middleware/authenticate.ts` - JWT token verification
   - `middleware/tenantContext.ts` - Multi-tenant context setting

   **Frontend (`services/`):**
   - `supabaseClient.ts` - API client (connects to backend, not Supabase)
   - `geminiService.ts` - Google Gemini AI integration
   - `livekitService.ts` - LiveKit real-time voice agent integration
   - `voiceFieldUpdateService.ts` - Voice command to field mapping
   - `mcpRagService.ts` - BS7671 knowledge base for voice assistant
   - `stripeService.ts` - Stripe client-side integration
   - `certificateService.ts` - Certificate API client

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
   - `LiveKitVoiceAssistant.tsx` - Real-time voice agent with <500ms latency
   - Dual-mode system: Certificate mode for field updates, Knowledge mode for BS7671 queries
   - Precise field targeting: "Circuit 1 R1+R2 0.25" updates only that specific circuit
   - Python agent (`livekit-agent/agent.py`) handles speech processing
   - Deepgram for speech-to-text, OpenAI for LLM and text-to-speech

3. **LiveKit Voice Agent Features**:
   - WebRTC-based real-time communication
   - Function calling for field updates and knowledge queries
   - BS7671 compliance validation in real-time
   - Context-aware responses based on current certificate section
   - MCP (Model Context Protocol) support for enhanced context awareness

### Database Structure

Uses self-hosted PostgreSQL with Row Level Security (RLS) for multi-tenant data isolation:

**Main Tables:**
- `tenants` - Multi-tenant organization/company records
- `users` - User authentication with tenant association
- `user_profiles` - Extended user information
- `certificates` - Certificate data with JSON fields for sections
- `companies` - Company details for certificates
- `engineers` - Engineer information and signatures
- `test_instruments` - Testing equipment records
- `subscriptions` - Stripe subscription tracking
- `subscription_users` - Team members for Pro/Company plans
- `boards`, `circuits` - Electrical board and circuit data

**Multi-Tenant Architecture:**
- All data tables include `tenant_id` foreign key
- RLS policies enforce tenant isolation at database level
- Users belong to a tenant via `users.tenant_id`
- Middleware sets tenant context for all queries

**Key Migrations:**
- Multi-tenant schema with RLS policies
- Subscription system tables
- Electraform-specific fields
- Boards and circuits management

### Payment & Subscription System

Monthly subscription billing (no credits):

| Plan | Price | Users | Features |
|------|-------|-------|----------|
| Starter | £4.99/mo | 1 | Unlimited certs, Voice AI, PDF export |
| Pro | £19.99/mo + £5/user | Up to 10 | Team collaboration, Import, Priority support |
| Company | £49.99/mo | 10 included | Custom branding, API access |

**Stripe Integration:**
- `backend/src/routes/subscriptions.ts` - Subscription management API
- `backend/src/routes/payments.ts` - Checkout session creation
- Webhook handling for subscription events
- Team seat management for Pro/Company plans

### State Management

Currently uses React's built-in state management (useState, useContext). The application follows a props-drilling pattern with local component state.

## Critical Rules

### NO MOCK DATA - EVER!
**NEVER insert mock data, dummy data, or test data into the database or codebase.** This is a strict rule that must always be followed:
- Do not create fake users, certificates, or any other records
- Do not populate tables with sample data for testing
- Use real user accounts and real data created through the application UI
- If data is needed for testing, guide the user to create it through the normal application flow
- This applies to all environments: development, staging, and production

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

### MCP Playwright Testing

Use MCP Playwright for end-to-end testing during development:

```bash
# Available MCP Playwright tools:
mcp__microsoft-playwright-mcp__browser_navigate  # Navigate to URL
mcp__microsoft-playwright-mcp__browser_screenshot  # Capture screenshot
mcp__microsoft-playwright-mcp__browser_click  # Click element
mcp__microsoft-playwright-mcp__browser_fill  # Fill form field
mcp__microsoft-playwright-mcp__browser_wait_for  # Wait for element
```

**Test-Driven Implementation Pattern:**
1. Implement feature
2. Run MCP Playwright test
3. Screenshot result for visual verification
4. If PASS → Continue to next feature
5. If FAIL → Fix and retest

### Test Components

Existing test components:
- `TestDemo.tsx` - Demo mode testing
- `ConnectionTest.tsx` - Database connection testing
- Various test scripts in root directory for API testing

### Backend Testing

```bash
# Run API tests
cd backend && npm test

# Test health endpoint
curl http://localhost:3001/health

# Test authentication
curl -X POST http://localhost:3001/api/v1/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password"}'
```

## Security Considerations

- API keys managed through environment variables (never hardcoded)
- PostgreSQL Row Level Security (RLS) policies enforce tenant isolation
- JWT authentication with access/refresh token pattern
- bcrypt password hashing (10+ rounds)
- Helmet.js security headers
- Rate limiting on authentication endpoints
- Stripe webhook signature verification
- Parameterized SQL queries (no string interpolation)
- CORS configured for production domains only
- Multi-tenant data isolation at database level

## British Standards Compliance

The application is built specifically for UK electrical standards:
- BS 7671 IET Wiring Regulations compliance
- UK-specific address formatting via `UKAddressFormatter.tsx`
- British Standards data in `/data/britishStandards.ts`
- Circuit templates and observations follow UK regulations

## LiveKit Voice Agent Setup

### Quick Start

1. **Install Python Dependencies**:
   ```bash
   cd livekit-agent
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Run the Agent**:
   ```bash
   cd livekit-agent
   source venv/bin/activate
   python agent.py dev  # Development mode with auto-reload
   ```

3. **Start the Application**:
   ```bash
   npm run dev
   ```

4. **Use Voice Assistant**:
   - Open a certificate for editing
   - Click the "Voice AI" toggle in the top toolbar
   - Click "Connect" to start the voice assistant
   - Start speaking naturally!

### Voice Commands

**Certificate Mode**:
- "Circuit 1 R1+R2 0.25" - Updates R1+R2 value for circuit 1
- "Set Ze to 0.35" - Updates external earth loop impedance
- "Circuit 3 Zs 0.82" - Updates Zs value for circuit 3

**Knowledge Mode**:
- "Switch to knowledge mode" - Activates knowledge assistant
- "What's the max Zs for 32A Type B?" - Returns BS7671 values
- "RCD requirements for bathrooms" - Returns regulations

### Architecture

- **LiveKitVoiceAssistant.tsx** - React component for UI
- **livekitService.ts** - WebRTC connection management
- **voiceFieldUpdateService.ts** - Field mapping and updates
- **mcpRagService.ts** - BS7671 knowledge base
- **agent.py** - Python LiveKit agent with dual modes

### API Services

- **LiveKit**: Real-time WebRTC communication (configured)
- **OpenAI**: GPT-4 and text-to-speech (configured)
- **Deepgram**: Speech-to-text (configured)
- **Langflow** (optional): Enhanced AI workflows
- Check outcome with MCP Playwrite