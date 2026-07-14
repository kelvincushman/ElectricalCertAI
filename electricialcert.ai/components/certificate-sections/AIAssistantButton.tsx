import React, { useState } from 'react';
import { Icon } from '../common/Icon';
import { cssVar } from '../../styles/theme';

interface AIAssistantButtonProps {
  sectionName: string;
  certificateType: string;
  certificateData: any;
  onFieldUpdate: (updates: Record<string, any>) => void;
  position?: 'fixed' | 'relative';
}

export const AIAssistantButton: React.FC<AIAssistantButtonProps> = ({
  sectionName,
  certificateType,
  certificateData,
  onFieldUpdate,
  position = 'fixed',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleFieldUpdate = (updates: Record<string, any>) => {
    console.log('AI Assistant field updates:', updates);
    onFieldUpdate(updates);
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* AI Assistant Button */}
      <button
        onClick={handleToggle}
        style={{
          position: position === 'fixed' ? 'fixed' : 'absolute',
          bottom: position === 'fixed' ? '80px' : '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: cssVar.sectionHeaderBg,
          color: 'white',
          border: 'none',
          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          transition: 'all 0.3s ease',
          zIndex: 1000,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
        }}
        title="AI Assistant - Click for help filling this section"
      >
        🤖
      </button>

      {/* AI Assistant Overlay */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '16px',
              width: '90%',
              maxWidth: '900px',
              height: '80vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Header */}
            <div
              style={{
                backgroundColor: cssVar.sectionHeaderBg,
                color: 'white',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '24px', marginBottom: '5px' }}>
                  AI Assistant for {sectionName}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
                  Click the orb and speak to fill in this section. You can say things like:
                </p>
              </div>
              <button
                onClick={handleToggle}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: 'white',
                  fontSize: '28px',
                  cursor: 'pointer',
                  padding: '0',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                ×
              </button>
            </div>

            {/* Content */}
            <div
              style={{
                flex: 1,
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Example Commands */}
              <div
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  right: '20px',
                  backgroundColor: '#f0f4ff',
                  borderRadius: '8px',
                  padding: '20px',
                }}
              >
                <h4 style={{ margin: '0 0 10px 0', color: cssVar.primary }}>Example Commands:</h4>
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#333' }}>
                  {getSectionCommands(sectionName).map((command, index) => (
                    <li key={index} style={{ marginBottom: '5px' }}>
                      "{command}"
                    </li>
                  ))}
                </ul>
              </div>

              {/* Voice Assistant */}
              <div style={{ marginTop: '120px', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ color: '#1a1a1a', marginBottom: '10px' }}>Voice features have been upgraded to LiveKit.</p>
                <p style={{ color: '#1a1a1a' }}>Use the <strong>Voice AI</strong> toggle in the certificate editor toolbar.</p>
              </div>

              {/* Instructions */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  textAlign: 'center',
                  color: '#1a1a1a',
                }}
              >
                <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}>
                  Click and hold the orb to speak, or click once to toggle listening
                </p>
                <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
                  The AI will understand your instructions and fill in the relevant fields
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function getSectionCommands(sectionName: string): string[] {
  const commandMap: Record<string, string[]> = {
    'Client Details': [
      'Client name is John Smith',
      'Client address is 123 High Street, Birmingham',
      'Phone number is 07123456789',
      'Email is john.smith@email.com',
    ],
    'Installation Details': [
      'Installation type is domestic',
      'Number of phases is single phase',
      'Supply voltage is 230 volts',
      'Main protective device is 100 amp',
    ],
    'Supply Characteristics': [
      'System type is TN-C-S',
      'Nominal voltage is 230',
      'Ze value is 0.35 ohms',
      'PFC is 3.5 kA',
    ],
    'Circuit Test Results': [
      'Circuit 1 is kitchen sockets rated at 32 amps',
      'Zs value is 0.82 ohms',
      'Insulation resistance is greater than 999',
      'RCD time is 18 milliseconds',
    ],
    'Observations': [
      'Add observation: Consumer unit requires upgrading, code C3',
      'Location is under stairs cupboard',
      'Circuit reference is DB1',
      'Observation is potentially dangerous, suggest code C2',
    ],
    'Declaration': [
      'Inspector name is John Doe',
      'Registration number is NICEIC 123456',
      'Next inspection date is 5 years',
      'Overall assessment is satisfactory',
    ],
  };

  return commandMap[sectionName] || [
    'Fill in the ' + sectionName.toLowerCase(),
    'Complete this section',
    'Help me with ' + sectionName.toLowerCase(),
  ];
}