# Electraform Pages Implementation Guide

## Overview
This guide outlines the implementation of all Electraform pages in our ElectricalCertAI application, maintaining their functionality while adding our AI enhancements.

## Page Implementation Priority

### Phase 1: Core Authentication & Navigation (Week 1)

#### 1.1 Login Page
```typescript
// pages/Login.tsx
import React, { useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { VoiceAssistantComplete } from '../components/VoiceAssistantCompleteFixed';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      alert(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>ElectricalCertAI</h1>
          <p>Professional Electrical Certificates with AI Assistance</p>
        </div>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <a href="/forgot-password" className="forgot-link">
              Forgot password?
            </a>
          </div>
          
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <div className="login-footer">
          <p>Don't have an account? <a href="/signup">Sign up</a></p>
          <p>Or <a href="/demo">Try Demo Mode</a></p>
        </div>
      </div>
      
      {/* AI Assistant for help */}
      <VoiceAssistantComplete 
        position="bottom-right"
        onFieldUpdate={(data) => {
          if (data.email) setEmail(data.email);
          if (data.password) setPassword(data.password);
        }}
      />
    </div>
  );
};
```

#### 1.2 Signup Page
```typescript
// pages/Signup.tsx
export const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    fullName: '',
    phone: '',
    agreeToTerms: false
  });

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h1>Create Your Account</h1>
        <p>Start creating professional electrical certificates</p>
        
        <form className="signup-form">
          <div className="form-section">
            <h3>Account Information</h3>
            <input type="email" placeholder="Email address" required />
            <input type="password" placeholder="Password" required />
            <input type="password" placeholder="Confirm password" required />
          </div>
          
          <div className="form-section">
            <h3>Personal Information</h3>
            <input type="text" placeholder="Full name" required />
            <input type="text" placeholder="Company name" />
            <input type="tel" placeholder="Phone number" />
          </div>
          
          <div className="form-section">
            <label className="checkbox-label">
              <input type="checkbox" required />
              I agree to the Terms of Service and Privacy Policy
            </label>
          </div>
          
          <button type="submit" className="signup-button">
            Create Account
          </button>
        </form>
        
        <div className="signup-footer">
          <p>Already have an account? <a href="/login">Sign in</a></p>
        </div>
      </div>
    </div>
  );
};
```

### Phase 2: Main Dashboard & Navigation (Week 1-2)

#### 2.1 Admin Dashboard (Enhanced)
```typescript
// pages/AdminDashboard.tsx
export const AdminDashboard: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [filter, setFilter] = useState<'all' | 'draft' | 'completed'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Certificates Dashboard</h1>
        <div className="header-actions">
          <button className="new-certificate-btn">
            + New Certificate
          </button>
          <button className="import-btn">Import</button>
          <button className="export-btn">Export</button>
        </div>
      </div>
      
      <div className="dashboard-filters">
        <SearchBar 
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search certificates..."
        />
        
        <FilterTabs>
          <Tab active={filter === 'all'} onClick={() => setFilter('all')}>
            All ({certificates.length})
          </Tab>
          <Tab active={filter === 'draft'} onClick={() => setFilter('draft')}>
            Draft ({certificates.filter(c => c.status === 'draft').length})
          </Tab>
          <Tab active={filter === 'completed'} onClick={() => setFilter('completed')}>
            Completed ({certificates.filter(c => c.status === 'completed').length})
          </Tab>
        </FilterTabs>
      </div>
      
      <div className="certificates-grid">
        <table className="certificates-table">
          <thead>
            <tr>
              <th>Certificate No.</th>
              <th>Type</th>
              <th>Client</th>
              <th>Installation</th>
              <th>Status</th>
              <th>Modified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCertificates.map(cert => (
              <CertificateRow 
                key={cert.id}
                certificate={cert}
                onEdit={() => navigateTo(`/certificate/${cert.id}`)}
                onDuplicate={() => duplicateCertificate(cert.id)}
                onDelete={() => deleteCertificate(cert.id)}
                onExport={() => exportCertificate(cert.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Quick Stats */}
      <div className="dashboard-stats">
        <StatCard title="This Month" value={monthlyCount} />
        <StatCard title="Total Certificates" value={totalCount} />
        <StatCard title="Credits Remaining" value={creditsRemaining} />
      </div>
    </div>
  );
};
```

### Phase 3: Data Management Pages (Week 2)

#### 3.1 Clients Management
```typescript
// pages/ClientsManagement.tsx
export const ClientsManagement: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  return (
    <div className="clients-page">
      <PageHeader 
        title="Clients"
        actions={
          <button onClick={() => setShowModal(true)}>
            + Add Client
          </button>
        }
      />
      
      <div className="clients-grid">
        {clients.map(client => (
          <ClientCard
            key={client.id}
            client={client}
            onEdit={(client) => {
              setEditingClient(client);
              setShowModal(true);
            }}
            onDelete={(id) => deleteClient(id)}
            onSelect={(client) => navigateTo(`/certificates?client=${client.id}`)}
          />
        ))}
      </div>
      
      {showModal && (
        <ClientModal
          client={editingClient}
          onSave={(client) => {
            if (editingClient) {
              updateClient(client);
            } else {
              createClient(client);
            }
            setShowModal(false);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

// components/ClientModal.tsx
export const ClientModal: React.FC<ClientModalProps> = ({ client, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    email: client?.email || '',
    phone: client?.phone || '',
    address: client?.address || '',
    notes: client?.notes || ''
  });

  return (
    <Modal title={client ? 'Edit Client' : 'New Client'} onClose={onClose}>
      <form onSubmit={(e) => {
        e.preventDefault();
        onSave(formData);
      }}>
        <FormField label="Client Name" required>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </FormField>
        
        <FormField label="Email">
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </FormField>
        
        <FormField label="Phone">
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </FormField>
        
        <FormField label="Address">
          <textarea
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            rows={3}
          />
        </FormField>
        
        <FormField label="Notes">
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            rows={3}
          />
        </FormField>
        
        <div className="modal-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">Save Client</button>
        </div>
      </form>
    </Modal>
  );
};
```

#### 3.2 Installations Management
```typescript
// pages/InstallationsManagement.tsx
export const InstallationsManagement: React.FC = () => {
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="installations-page">
      <PageHeader 
        title="Installations"
        actions={
          <button onClick={() => setShowModal(true)}>
            + Add Installation
          </button>
        }
      />
      
      <div className="installations-list">
        <table className="data-table">
          <thead>
            <tr>
              <th>Address</th>
              <th>Client</th>
              <th>Occupier</th>
              <th>Supply Number</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {installations.map(installation => (
              <tr key={installation.id}>
                <td>{installation.address}</td>
                <td>{installation.client?.name}</td>
                <td>{installation.occupierName}</td>
                <td>{installation.supplyNumber}</td>
                <td>{installation.premisesType}</td>
                <td>
                  <ActionMenu>
                    <MenuItem onClick={() => editInstallation(installation)}>Edit</MenuItem>
                    <MenuItem onClick={() => duplicateInstallation(installation)}>Duplicate</MenuItem>
                    <MenuItem onClick={() => deleteInstallation(installation.id)}>Delete</MenuItem>
                  </ActionMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {showModal && (
        <InstallationModal
          onSave={(installation) => {
            createInstallation(installation);
            setShowModal(false);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};
```

### Phase 4: Certificate Management (Week 2-3)

#### 4.1 Certificate Types Page
```typescript
// pages/CertificateTypes.tsx
export const CertificateTypes: React.FC = () => {
  const certificateCategories = {
    'BS 7671 Electrical': [
      { code: 'EICR', name: 'Electrical Installation Condition Report', popular: true },
      { code: 'EICS', name: 'Electrical Installation Certificate (Short)', popular: true },
      { code: 'MW', name: 'Minor Works Certificate', popular: true },
      { code: 'MW3', name: 'Minor Works Certificate (3 Circuits)' },
      { code: 'SCC', name: 'Safety Certificate Compliance' },
      { code: 'EDN', name: 'Electrical Danger Notice' },
      // ... more types
    ],
    'Fire Alarm': [
      { code: 'FA-COMM', name: 'Fire Alarm Commissioning' },
      { code: 'FA-SERVICE', name: 'Fire Alarm Service' },
      // ... more types
    ],
    'Emergency Lighting': [
      { code: 'EL-SMALL', name: 'Emergency Lighting (< 50 points)' },
      { code: 'EL-LARGE', name: 'Emergency Lighting (> 50 points)' },
      // ... more types
    ],
    'Specialized': [
      { code: 'PAT', name: 'PAT Testing' },
      { code: 'EV', name: 'EV Charging Installation' },
      { code: 'SOLAR', name: 'Solar PV Installation' },
      // ... more types
    ]
  };

  return (
    <div className="certificate-types-page">
      <PageHeader title="Certificate Types" />
      
      <div className="types-info">
        <p>Select a certificate type to create a new certificate. Popular types are highlighted.</p>
      </div>
      
      {Object.entries(certificateCategories).map(([category, types]) => (
        <div key={category} className="certificate-category">
          <h2>{category}</h2>
          <div className="types-grid">
            {types.map(type => (
              <CertificateTypeCard
                key={type.code}
                type={type}
                isPopular={type.popular}
                onClick={() => createCertificate(type.code)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
```

### Phase 5: Account Management (Week 3)

#### 5.1 My Account Page
```typescript
// pages/MyAccount.tsx
export const MyAccount: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'signature'>('profile');
  const [profile, setProfile] = useState<UserProfile>(null);

  return (
    <div className="my-account-page">
      <PageHeader title="My Account" />
      
      <div className="account-tabs">
        <Tab active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>
          Profile Details
        </Tab>
        <Tab active={activeTab === 'company'} onClick={() => setActiveTab('company')}>
          Company Details
        </Tab>
        <Tab active={activeTab === 'signature'} onClick={() => setActiveTab('signature')}>
          Signature
        </Tab>
      </div>
      
      <div className="tab-content">
        {activeTab === 'profile' && (
          <ProfileForm
            profile={profile}
            onSave={(data) => updateProfile(data)}
          />
        )}
        
        {activeTab === 'company' && (
          <CompanyForm
            company={profile?.company}
            onSave={(data) => updateCompany(data)}
          />
        )}
        
        {activeTab === 'signature' && (
          <SignatureManager
            signature={profile?.signature}
            onSave={(signature) => updateSignature(signature)}
          />
        )}
      </div>
      
      <div className="account-actions">
        <button className="change-password-btn">Change Password</button>
        <button className="export-data-btn">Export My Data</button>
        <button className="delete-account-btn danger">Delete Account</button>
      </div>
    </div>
  );
};
```

#### 5.2 Settings Page
```typescript
// pages/Settings.tsx
export const Settings: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(null);

  return (
    <div className="settings-page">
      <PageHeader title="Settings" />
      
      <div className="settings-sections">
        <SettingsSection title="Certificate Preferences">
          <Setting label="Default Certificate Type">
            <select value={settings?.defaultCertType} onChange={(e) => updateSetting('defaultCertType', e.target.value)}>
              <option value="">None</option>
              <option value="EICR">EICR</option>
              <option value="EICS">EICS</option>
              <option value="MW">Minor Works</option>
            </select>
          </Setting>
          
          <Setting label="Certificate Color Scheme">
            <ColorPicker
              value={settings?.certificateColor}
              onChange={(color) => updateSetting('certificateColor', color)}
            />
          </Setting>
          
          <Setting label="Auto-save Interval">
            <select value={settings?.autoSaveInterval} onChange={(e) => updateSetting('autoSaveInterval', e.target.value)}>
              <option value="30">30 seconds</option>
              <option value="60">1 minute</option>
              <option value="300">5 minutes</option>
              <option value="0">Disabled</option>
            </select>
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="AI Assistant Settings">
          <Setting label="Enable Voice Commands">
            <Toggle
              checked={settings?.enableVoice}
              onChange={(checked) => updateSetting('enableVoice', checked)}
            />
          </Setting>
          
          <Setting label="AI Suggestions">
            <Toggle
              checked={settings?.enableAISuggestions}
              onChange={(checked) => updateSetting('enableAISuggestions', checked)}
            />
          </Setting>
          
          <Setting label="Auto-populate from Photos">
            <Toggle
              checked={settings?.enablePhotoAnalysis}
              onChange={(checked) => updateSetting('enablePhotoAnalysis', checked)}
            />
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="Email Notifications">
          <Setting label="Certificate Reminders">
            <Toggle
              checked={settings?.emailReminders}
              onChange={(checked) => updateSetting('emailReminders', checked)}
            />
          </Setting>
          
          <Setting label="Monthly Reports">
            <Toggle
              checked={settings?.monthlyReports}
              onChange={(checked) => updateSetting('monthlyReports', checked)}
            />
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="PAT Testing">
          <Setting label="Default Retest Period">
            <select value={settings?.patRetestPeriod} onChange={(e) => updateSetting('patRetestPeriod', e.target.value)}>
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">12 months</option>
              <option value="24">24 months</option>
            </select>
          </Setting>
        </SettingsSection>
      </div>
      
      <div className="settings-actions">
        <button className="save-settings-btn">Save Settings</button>
        <button className="reset-settings-btn">Reset to Defaults</button>
      </div>
    </div>
  );
};
```

### Phase 6: Additional Features (Week 3-4)

#### 6.1 Buy Credits Page
```typescript
// pages/BuyCredits.tsx
export const BuyCredits: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<string>(null);
  
  const creditPackages = [
    { id: 'starter', credits: 10, price: 9.99, popular: false },
    { id: 'professional', credits: 50, price: 39.99, popular: true },
    { id: 'business', credits: 100, price: 69.99, popular: false },
    { id: 'enterprise', credits: 500, price: 299.99, popular: false }
  ];

  return (
    <div className="buy-credits-page">
      <PageHeader title="Buy Credits" />
      
      <div className="credits-info">
        <div className="current-balance">
          <h3>Current Balance</h3>
          <p className="balance-amount">{currentCredits} credits</p>
        </div>
        
        <div className="credits-explanation">
          <h3>How Credits Work</h3>
          <ul>
            <li>1 credit = 1 certificate</li>
            <li>Credits never expire</li>
            <li>Bulk discounts available</li>
          </ul>
        </div>
      </div>
      
      <div className="packages-grid">
        {creditPackages.map(pkg => (
          <CreditPackage
            key={pkg.id}
            package={pkg}
            isSelected={selectedPackage === pkg.id}
            onSelect={() => setSelectedPackage(pkg.id)}
          />
        ))}
      </div>
      
      <div className="purchase-section">
        <PaymentForm
          selectedPackage={creditPackages.find(p => p.id === selectedPackage)}
          onSuccess={() => {
            toast.success('Credits added successfully!');
            refreshCredits();
          }}
        />
      </div>
      
      <div className="purchase-history">
        <h3>Purchase History</h3>
        <PurchaseHistoryTable />
      </div>
    </div>
  );
};
```

#### 6.2 Support Page
```typescript
// pages/Support.tsx
export const Support: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'faq' | 'contact' | 'guides'>('faq');

  return (
    <div className="support-page">
      <PageHeader title="Support" />
      
      <div className="support-tabs">
        <Tab active={activeSection === 'faq'} onClick={() => setActiveSection('faq')}>
          FAQ
        </Tab>
        <Tab active={activeSection === 'contact'} onClick={() => setActiveSection('contact')}>
          Contact Us
        </Tab>
        <Tab active={activeSection === 'guides'} onClick={() => setActiveSection('guides')}>
          User Guides
        </Tab>
      </div>
      
      {activeSection === 'faq' && (
        <FAQSection>
          <FAQItem 
            question="How do I create my first certificate?"
            answer="Click the 'New Certificate' button on the dashboard..."
          />
          <FAQItem 
            question="How does the AI assistant work?"
            answer="Our AI assistant, iSparky, uses voice commands..."
          />
          {/* More FAQs */}
        </FAQSection>
      )}
      
      {activeSection === 'contact' && (
        <ContactForm>
          <FormField label="Subject">
            <select>
              <option>Technical Support</option>
              <option>Billing Question</option>
              <option>Feature Request</option>
              <option>Other</option>
            </select>
          </FormField>
          <FormField label="Message">
            <textarea rows={6} placeholder="Describe your issue..." />
          </FormField>
          <button type="submit">Send Message</button>
        </ContactForm>
      )}
      
      {activeSection === 'guides' && (
        <UserGuides>
          <GuideCard
            title="Getting Started"
            description="Learn the basics of creating certificates"
            link="/guides/getting-started"
          />
          <GuideCard
            title="Using Voice Commands"
            description="Master the AI assistant features"
            link="/guides/voice-commands"
          />
          {/* More guides */}
        </UserGuides>
      )}
    </div>
  );
};
```

### Phase 7: Mobile Optimization (Week 4)

#### 7.1 Mobile Navigation
```typescript
// components/MobileNavigation.tsx
export const MobileNavigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="mobile-header">
        <button className="menu-toggle" onClick={() => setIsMenuOpen(true)}>
          ☰
        </button>
        <h1>ElectricalCertAI</h1>
        <button className="quick-action">
          +
        </button>
      </div>
      
      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu">
            <div className="menu-header">
              <h2>Menu</h2>
              <button onClick={() => setIsMenuOpen(false)}>×</button>
            </div>
            
            <nav className="mobile-nav">
              <NavLink to="/dashboard" icon="📊">Dashboard</NavLink>
              <NavLink to="/certificates/new" icon="➕">New Certificate</NavLink>
              <NavLink to="/clients" icon="👥">Clients</NavLink>
              <NavLink to="/installations" icon="🏠">Installations</NavLink>
              <NavLink to="/account" icon="👤">My Account</NavLink>
              <NavLink to="/settings" icon="⚙️">Settings</NavLink>
              <NavLink to="/support" icon="❓">Support</NavLink>
            </nav>
            
            <div className="menu-footer">
              <div className="credits-display">
                Credits: {credits}
              </div>
              <button className="logout-btn">Sign Out</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
```

## Implementation Timeline

### Week 1: Authentication & Core
- Login, Signup, Forgot Password pages
- Basic routing and navigation
- Admin Dashboard enhancement

### Week 2: Data Management
- Clients Management
- Installations Management
- Certificate Types selector

### Week 3: Account Features
- My Account page
- Settings page
- Buy Credits functionality

### Week 4: Support & Mobile
- Support page with FAQ
- What's New page
- Mobile optimizations

### Week 5: Integration & Testing
- AI integration across all pages
- Testing and bug fixes
- Performance optimization

### Week 6: Polish & Launch
- Final UI polish
- Documentation
- Deployment preparation

## Key Integration Points

1. **AI Assistant**: Available on all pages for help
2. **Voice Commands**: Context-aware on each page
3. **Auto-save**: Works across all forms
4. **Responsive Design**: Mobile-first approach
5. **Offline Mode**: Core features work offline
6. **Real-time Sync**: When connection restored

This implementation plan ensures we clone all Electraform functionality while adding our AI enhancements throughout the application.