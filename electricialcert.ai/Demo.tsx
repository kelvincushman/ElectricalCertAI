import React, { useState } from 'react';
// import { LangflowTest } from './components/LangflowTest';

export const Demo: React.FC = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    installationAddress: '',
    certificateType: 'EIC',
    zsValue: '',
    circuitDescription: ''
  });
  const [currentSection, setCurrentSection] = useState('client_details');
  const [lastUpdate, setLastUpdate] = useState('');

  const handleFieldUpdate = (updates: Record<string, any>) => {
    console.log('Field updates:', updates);
    
    // Map common field names
    const fieldMapping: Record<string, string> = {
      'client_name': 'clientName',
      'client name': 'clientName',
      'installation_address': 'installationAddress',
      'installation address': 'installationAddress',
      'address': 'installationAddress',
      'zs_value': 'zsValue',
      'zs': 'zsValue',
      'circuit_description': 'circuitDescription',
      'circuit description': 'circuitDescription'
    };

    const mappedUpdates: Record<string, any> = {};
    Object.entries(updates).forEach(([key, value]) => {
      const mappedKey = fieldMapping[key.toLowerCase()] || key;
      mappedUpdates[mappedKey] = value;
    });

    setFormData(prev => ({ ...prev, ...mappedUpdates }));
    setLastUpdate(`Updated: ${Object.keys(mappedUpdates).join(', ')}`);
    
    // Clear update message after 3 seconds
    setTimeout(() => setLastUpdate(''), 3000);
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    setLastUpdate(`Navigated to: ${section}`);
    setTimeout(() => setLastUpdate(''), 3000);
  };

  const handleImageCapture = () => {
    alert('Camera would open here for image capture');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>⚡ iSparky Voice Assistant Demo</h1>
        <p style={styles.subtitle}>Try these voice commands:</p>
        <div style={styles.examples}>
          <span style={styles.example}>"Client name is John Smith"</span>
          <span style={styles.example}>"Installation address is 42 High Street"</span>
          <span style={styles.example}>"What's the maximum Zs for a 32A Type B MCB?"</span>
          <span style={styles.example}>"Go to test results"</span>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.formSection}>
          <h2 style={styles.sectionTitle}>
            {currentSection.replace(/_/g, ' ').toUpperCase()}
          </h2>
          
          <div style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Certificate Type</label>
              <select 
                style={styles.select}
                value={formData.certificateType}
                onChange={(e) => setFormData(prev => ({ ...prev, certificateType: e.target.value }))}
              >
                <option value="EIC">EIC - Electrical Installation Certificate</option>
                <option value="EICR">EICR - Condition Report</option>
                <option value="MWC">MWC - Minor Works Certificate</option>
              </select>
            </div>

            {currentSection === 'client_details' && (
              <>
                <div style={styles.field}>
                  <label style={styles.label}>Client Name</label>
                  <input
                    type="text"
                    style={styles.input}
                    value={formData.clientName}
                    onChange={(e) => setFormData(prev => ({ ...prev, clientName: e.target.value }))}
                    placeholder="Say: 'Client name is...'"
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Installation Address</label>
                  <input
                    type="text"
                    style={styles.input}
                    value={formData.installationAddress}
                    onChange={(e) => setFormData(prev => ({ ...prev, installationAddress: e.target.value }))}
                    placeholder="Say: 'Address is...'"
                  />
                </div>
              </>
            )}

            {currentSection === 'test_results' && (
              <>
                <div style={styles.field}>
                  <label style={styles.label}>Circuit Description</label>
                  <input
                    type="text"
                    style={styles.input}
                    value={formData.circuitDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, circuitDescription: e.target.value }))}
                    placeholder="Say: 'Circuit 1 is...'"
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Zs Value (Ω)</label>
                  <input
                    type="text"
                    style={styles.input}
                    value={formData.zsValue}
                    onChange={(e) => setFormData(prev => ({ ...prev, zsValue: e.target.value }))}
                    placeholder="Say: 'Zs value is...'"
                  />
                </div>
              </>
            )}
          </div>

          {lastUpdate && (
            <div style={styles.updateMessage}>
              ✓ {lastUpdate}
            </div>
          )}

          <div style={styles.navigation}>
            <button
              style={styles.navButton}
              onClick={() => setCurrentSection('client_details')}
              disabled={currentSection === 'client_details'}
            >
              Client Details
            </button>
            <button
              style={styles.navButton}
              onClick={() => setCurrentSection('test_results')}
              disabled={currentSection === 'test_results'}
            >
              Test Results
            </button>
          </div>
        </div>

        <div style={styles.instructions}>
          <h3 style={styles.instructionTitle}>How to use:</h3>
          <ol style={styles.instructionList}>
            <li>Click the glowing orb to activate iSparky</li>
            <li>Click again (or tap and hold) to speak</li>
            <li>Try voice commands to fill the form</li>
            <li>Ask technical questions about electrical regulations</li>
            <li>Navigate between sections with voice</li>
          </ol>
          
          <div style={styles.features}>
            <h4 style={styles.featureTitle}>Features:</h4>
            <ul style={styles.featureList}>
              <li>✨ Modern gradient orb that responds to voice</li>
              <li>🎤 ElevenLabs natural voice responses</li>
              <li>🧠 Langflow AI for intelligent processing</li>
              <li>📝 Automatic form filling from voice</li>
              <li>⚡ Real-time electrical knowledge</li>
            </ul>
          </div>
        </div>
      </div>

      
      {/* Langflow Test Component */}
      {/* <LangflowTest /> */}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f7',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    backgroundColor: '#000',
    color: '#fff',
    padding: '40px 20px',
    textAlign: 'center'
  },
  title: {
    fontSize: '36px',
    fontWeight: '600',
    margin: '0 0 10px 0'
  },
  subtitle: {
    fontSize: '16px',
    opacity: 0.8,
    margin: '0 0 20px 0'
  },
  examples: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  example: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    backdropFilter: 'blur(10px)'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px'
  },
  formSection: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#1d1d1f'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1a1a1a'
  },
  input: {
    padding: '12px 16px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #d2d2d7',
    outline: 'none',
    transition: 'border-color 0.2s',
    backgroundColor: '#f5f5f7'
  },
  select: {
    padding: '12px 16px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #d2d2d7',
    outline: 'none',
    backgroundColor: '#f5f5f7',
    cursor: 'pointer'
  },
  updateMessage: {
    marginTop: '20px',
    padding: '12px 16px',
    backgroundColor: '#34c759',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '500',
    animation: 'fadeIn 0.3s ease'
  },
  navigation: {
    display: 'flex',
    gap: '10px',
    marginTop: '30px'
  },
  navButton: {
    flex: 1,
    padding: '12px 20px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#007aff',
    color: '#fff',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  instructions: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
  },
  instructionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#1d1d1f'
  },
  instructionList: {
    fontSize: '15px',
    lineHeight: '1.8',
    color: '#1a1a1a',
    paddingLeft: '20px'
  },
  features: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f5f5f7',
    borderRadius: '12px'
  },
  featureTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#1d1d1f'
  },
  featureList: {
    fontSize: '14px',
    lineHeight: '1.8',
    color: '#1a1a1a',
    listStyle: 'none',
    padding: 0
  }
};