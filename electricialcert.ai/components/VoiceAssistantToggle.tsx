import React, { useState, useEffect, useRef } from 'react';
import { livekitService } from '../services/livekitService';
import { voiceFieldUpdateService } from '../services/voiceFieldUpdateService';
import { supabase } from '../services/supabaseClient';

interface VoiceAssistantToggleProps {
  certificate: any;
  onFieldUpdate: (updates: Record<string, any>) => void;
  currentSection: string;
}

export const VoiceAssistantToggle: React.FC<VoiceAssistantToggleProps> = ({
  certificate,
  onFieldUpdate,
  currentSection  // Keep for future use when we want context-aware responses
}) => {
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'certificate' | 'knowledge'>('certificate');
  const [status, setStatus] = useState<string>('Inactive');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const connectionRef = useRef<boolean>(false);

  // Auto-connect when activated
  useEffect(() => {
    if (isActive && !connectionRef.current) {
      connectToVoice();
    } else if (!isActive && connectionRef.current) {
      disconnectVoice();
    }
  }, [isActive]);

  // Initialize field update service
  useEffect(() => {
    if (certificate && onFieldUpdate) {
      voiceFieldUpdateService.initialize(certificate.id, certificate, onFieldUpdate);
    }
  }, [certificate, onFieldUpdate]);

  // Setup message handlers
  useEffect(() => {
    const handleFieldUpdate = (message: any) => {
      if (message.metadata?.field && message.metadata?.value) {
        setStatus(`Updated ${message.metadata.field}`);
        setTimeout(() => setStatus('Listening...'), 2000);
      }
    };

    const handleResponse = (message: any) => {
      setStatus(message.content || 'Listening...');
    };

    const handleSpeaking = (message: any) => {
      if (message.content === 'speaking') {
        setIsSpeaking(true);
        setIsListening(false);
      } else {
        setIsSpeaking(false);
        setIsListening(true);
      }
    };

    livekitService.onMessage('fieldUpdate', handleFieldUpdate);
    livekitService.onMessage('field_update', handleFieldUpdate);
    livekitService.onMessage('response', handleResponse);
    livekitService.onMessage('knowledge', handleResponse);
    livekitService.onMessage('speaking', handleSpeaking);

    return () => {
      livekitService.offMessage('fieldUpdate');
      livekitService.offMessage('field_update');
      livekitService.offMessage('response');
      livekitService.offMessage('knowledge');
      livekitService.offMessage('speaking');
    };
  }, []);

  const connectToVoice = async () => {
    if (isConnecting || connectionRef.current) return;
    
    setIsConnecting(true);
    setStatus('Connecting...');

    try {
      // Get user session
      const { data: { user } } = await supabase.auth.getUser();
      
      // Generate room name
      const roomName = certificate?.id ? `cert-${certificate.id}` : `test_${Date.now()}`;
      const participantName = user ? `electrician-${user.id.substring(0, 8)}` : `electrician-${Date.now()}`;

      // Connect to LiveKit
      await livekitService.connectToAgent(
        roomName, 
        participantName, 
        mode, 
        user?.id, 
        certificate?.id
      );
      
      connectionRef.current = true;
      setIsListening(true);
      setStatus(`${mode === 'knowledge' ? '📚 Knowledge' : '📝 Certificate'} mode - Speak now!`);
      
    } catch (error) {
      console.error('Connection error:', error);
      setStatus('Connection failed');
      setIsActive(false);
      connectionRef.current = false;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectVoice = async () => {
    try {
      await livekitService.disconnect();
      connectionRef.current = false;
      setStatus('Disconnected');
      setIsListening(false);
      setIsSpeaking(false);
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  };

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const switchMode = async () => {
    const newMode = mode === 'certificate' ? 'knowledge' : 'certificate';
    setMode(newMode);
    
    if (connectionRef.current) {
      await livekitService.switchMode(newMode);
      setStatus(`Switched to ${newMode === 'knowledge' ? '📚 Knowledge' : '📝 Certificate'} mode`);
    }
  };

  // Calculate orb animation based on state
  const getOrbStyle = () => {
    const baseStyle: React.CSSProperties = {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      position: 'relative' as const,
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    };

    if (!isActive) {
      return {
        ...baseStyle,
        background: '#ccc',
      };
    }

    if (isConnecting) {
      return {
        ...baseStyle,
        background: 'linear-gradient(45deg, #ffd700, #ff8c00)',
        animation: 'pulse 1s infinite',
      };
    }

    if (isSpeaking) {
      return {
        ...baseStyle,
        background: 'linear-gradient(45deg, #00ff00, #32cd32)',
        animation: 'speak 0.3s infinite',
        boxShadow: '0 0 30px rgba(0, 255, 0, 0.5)',
      };
    }

    if (isListening) {
      return {
        ...baseStyle,
        background: 'linear-gradient(45deg, #10b981, #34d399)',
        animation: 'listen 2s infinite',
        boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)',
      };
    }

    return baseStyle;
  };

  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
          }
          
          @keyframes speak {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
          
          @keyframes listen {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.05); opacity: 1; }
          }
          
          @keyframes gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .voice-orb::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: linear-gradient(45deg, #ff00ff, #00ffff, #ffff00, #ff00ff);
            border-radius: 50%;
            opacity: 0;
            z-index: -1;
            transition: opacity 0.3s;
            animation: gradient-shift 3s infinite;
            background-size: 300% 300%;
          }
          
          .voice-orb.active::before {
            opacity: 0.5;
          }
          
          .voice-orb.speaking::before {
            opacity: 1;
            animation: gradient-shift 0.5s infinite;
          }
        `}
      </style>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 15px',
        borderLeft: '1px solid #ddd',
        backgroundColor: isActive ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
        borderRadius: '12px',
        transition: 'all 0.3s',
      }}>
        {/* Animated Voice Orb */}
        <div 
          className={`voice-orb ${isActive ? 'active' : ''} ${isSpeaking ? 'speaking' : ''}`}
          style={getOrbStyle()}
          onClick={handleToggle}
          title={isActive ? 'Click to stop' : 'Click to start voice assistant'}
        >
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '20px',
            cursor: 'pointer',
          }}>
            {isConnecting ? '⏳' : isSpeaking ? '🗣️' : isListening ? '👂' : '🎤'}
          </div>
        </div>

        {/* Main Toggle Button */}
        <button
          onClick={handleToggle}
          disabled={isConnecting}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            backgroundColor: isActive ? '#dc3545' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: isConnecting ? 'wait' : 'pointer',
            transition: 'all 0.3s',
            minWidth: '120px',
            boxShadow: isActive ? '0 2px 10px rgba(220, 53, 69, 0.3)' : '0 2px 10px rgba(16, 185, 129, 0.3)',
          }}
        >
          {isConnecting ? 'Connecting...' : isActive ? 'Stop Voice' : 'Start Voice'}
        </button>

        {/* Mode Toggle - Only visible when active */}
        {isActive && (
          <>
            <button
              onClick={switchMode}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                backgroundColor: mode === 'certificate' ? '#28a745' : '#6f42c1',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
              }}
              title={`Switch to ${mode === 'certificate' ? 'Knowledge' : 'Certificate'} mode`}
            >
              <span>{mode === 'certificate' ? '📝' : '📚'}</span>
              {mode === 'certificate' ? 'Certificate' : 'Knowledge'}
            </button>

            {/* Status Display with gradient background */}
            <div style={{
              padding: '8px 14px',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))',
              borderRadius: '6px',
              fontSize: '13px',
              color: '#333',
              minWidth: '180px',
              fontWeight: '500',
              boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.05)',
            }}>
              {isSpeaking ? '🗣️ Agent speaking...' : isListening ? '👂 Listening...' : status}
            </div>
          </>
        )}

        {/* Quick Tips - Only when active */}
        {isActive && (
          <div style={{
            marginLeft: 'auto',
            fontSize: '12px',
            color: '#666',
            fontStyle: 'italic',
            opacity: 0.8,
          }}>
            {mode === 'certificate' 
              ? 'Say "Circuit 1 R1+R2 0.25"' 
              : 'Ask "Max Zs for 32A Type B?"'}
          </div>
        )}
      </div>
    </>
  );
};