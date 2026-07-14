/**
 * LiveKit Voice Assistant Component
 * Real-time voice agent integration with LiveKit
 */

import React, { useState, useEffect, useRef } from 'react';
import { livekitService, AgentMessage } from '../services/livekitService';
import { voiceFieldUpdateService } from '../services/voiceFieldUpdateService';
import { mcpLangflowService } from '../services/mcpLangflowService';
import { supabase } from '../services/supabaseClient';
import './LiveKitVoiceAssistant.css';

interface LiveKitVoiceAssistantProps {
  certificateId?: string;
  certificateData?: any;
  onFieldUpdate?: (updates: Record<string, any>) => void;
  currentSection?: string;
}

export const LiveKitVoiceAssistant: React.FC<LiveKitVoiceAssistantProps> = ({
  certificateId,
  certificateData,
  onFieldUpdate,
  currentSection
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [mode, setMode] = useState<'knowledge' | 'certificate'>('certificate');
  const [status, setStatus] = useState<string>('Disconnected');
  const [lastMessage, setLastMessage] = useState<string>('');
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Get user ID on mount and initialize MCP service
  useEffect(() => {
    const getUserId = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        
        // Initialize MCP service with user context
        try {
          await mcpLangflowService.initialize(user.id, certificateId);
        } catch (error) {
          console.warn('MCP service initialization failed:', error);
        }
      }
    };
    getUserId();
  }, [certificateId]);

  // Initialize field update service
  useEffect(() => {
    if (certificateId && certificateData && onFieldUpdate) {
      voiceFieldUpdateService.initialize(certificateId, certificateData, onFieldUpdate);
    }
  }, [certificateId, certificateData, onFieldUpdate]);

  // Setup LiveKit message handlers
  useEffect(() => {
    // Handle field updates from agent
    livekitService.onMessage('fieldUpdate', (message: AgentMessage) => {
      if (message.metadata?.field && message.metadata?.value && onFieldUpdate) {
        // Process field update using voice field update service
        const processUpdate = async () => {
          try {
            const result = await voiceFieldUpdateService.processVoiceCommand(
              `${message.metadata.field} ${message.metadata.value}`
            );
            if (result.success) {
              setLastMessage(result.confirmation);
            } else {
              setLastMessage(result.error || 'Failed to update field');
            }
          } catch (error) {
            console.error('Error processing field update:', error);
            setLastMessage('Error processing field update');
          }
        };
        
        processUpdate();
      }
    });

    // Handle enhanced field updates from MCP agent
    livekitService.onMessage('field_update', (message: AgentMessage) => {
      if (message.metadata?.field_path && message.metadata?.value !== undefined && onFieldUpdate) {
        const fieldPath = message.metadata.field_path;
        const value = message.metadata.value;
        const circuitNumber = message.metadata.circuit_number;
        const boardName = message.metadata.board_name;
        const validationStatus = message.metadata.validation_status;
        
        let updates: Record<string, any> = {};
        
        // Handle circuit field updates
        if (circuitNumber && fieldPath) {
          const circuitIndex = circuitNumber - 1;
          const circuits = certificateData?.circuit_tests || [];
          
          // Ensure circuit exists
          while (circuits.length <= circuitIndex) {
            circuits.push({
              id: (circuits.length + 1).toString(),
              circuitDesignation: `Circuit ${circuits.length + 1}`,
            });
          }
          
          // Update the specific field
          circuits[circuitIndex] = {
            ...circuits[circuitIndex],
            [fieldPath]: value
          };
          
          updates = { circuit_tests: circuits };
          
        } else if (boardName && fieldPath) {
          // Handle board field updates
          const boards = certificateData?.boards || [];
          const boardIndex = boards.findIndex((b: any) => 
            b.id === boardName || b.db_name === boardName
          );
          
          if (boardIndex >= 0) {
            boards[boardIndex] = {
              ...boards[boardIndex],
              [fieldPath]: value
            };
            updates = { boards };
          }
          
        } else {
          // Simple field update
          updates = { [fieldPath]: value };
        }
        
        // Apply the update
        onFieldUpdate(updates);
        
        // Show validation warning if needed
        if (validationStatus === 'warning') {
          setLastMessage(`${message.content} ⚠️ Please verify this value`);
        } else if (validationStatus === 'invalid') {
          setLastMessage(`${message.content} ❌ Invalid value detected`);
        } else {
          setLastMessage(message.content || `Updated ${fieldPath} to ${value}`);
        }
      }
    });

    // Handle compliance check responses
    livekitService.onMessage('compliance_check', (message: AgentMessage) => {
      const isCompliant = message.metadata?.is_compliant;
      const regulation = message.metadata?.regulation_reference;
      
      let displayMessage = message.content;
      if (regulation) {
        displayMessage += ` (${regulation})`;
      }
      
      if (isCompliant === false) {
        displayMessage = `⚠️ ${displayMessage}`;
      } else if (isCompliant === true) {
        displayMessage = `✅ ${displayMessage}`;
      }
      
      setLastMessage(displayMessage);
    });

    // Handle navigation responses
    livekitService.onMessage('navigation', (message: AgentMessage) => {
      setLastMessage(`📍 ${message.content}`);
      
      // Could trigger actual navigation in the certificate form
      const target = message.metadata?.target;
      if (target && onFieldUpdate) {
        // Send navigation event to parent component
        onFieldUpdate({ _navigation_target: target });
      }
    });

    // Handle knowledge responses
    livekitService.onMessage('knowledge', async (message: AgentMessage) => {
      if (message.metadata?.query_type === 'bs7671' && userId) {
        try {
          // Process through MCP service for user-specific context
          const response = await mcpLangflowService.processMessage(message.content);
          
          // Store the query in user's knowledge base
          await mcpLangflowService.storeDocument(message.content, {
            type: 'bs7671_query',
            response: response.message,
            source: 'voice'
          });
          
          setLastMessage(response.message || message.content);
        } catch (error) {
          console.error('MCP processing failed:', error);
          setLastMessage(message.content);
        }
      } else {
        setLastMessage(message.content);
      }
      
      if (message.metadata?.regulations) {
        console.log('Regulations:', message.metadata.regulations);
      }
    });

    // Handle general responses
    livekitService.onMessage('response', (message: AgentMessage) => {
      setLastMessage(message.content);
    });

    // Handle speaking status
    livekitService.onMessage('speaking', (message: AgentMessage) => {
      setStatus(message.content === 'speaking' ? 'Agent speaking...' : 'Listening...');
    });

    return () => {
      livekitService.offMessage('fieldUpdate');
      livekitService.offMessage('field_update');
      livekitService.offMessage('compliance_check');
      livekitService.offMessage('navigation');
      livekitService.offMessage('knowledge');
      livekitService.offMessage('response');
      livekitService.offMessage('speaking');
    };
  }, [onFieldUpdate]);

  /**
   * Connect to LiveKit agent
   */
  const connect = async () => {
    if (isConnecting || isConnected) return;

    setIsConnecting(true);
    setError(null);
    setStatus('Connecting...');

    try {
      // Check if configured
      if (!livekitService.isConfigured()) {
        throw new Error('LiveKit not configured. Please add API credentials.');
      }

      // Generate room name based on certificate or use demo
      const roomName = certificateId ? `cert-${certificateId}` : 'demo-room';
      const participantName = userId ? `electrician-${userId.substring(0, 8)}` : `electrician-${Date.now()}`;

      // Connect to agent with user isolation
      await livekitService.connectToAgent(roomName, participantName, mode, userId || undefined, certificateId);
      
      setIsConnected(true);
      setStatus('Connected - Say something!');
      setLastMessage(`${mode === 'knowledge' ? 'Knowledge' : 'Certificate'} Assistant ready`);
    } catch (err) {
      console.error('Connection error:', err);
      setError(err instanceof Error ? err.message : 'Failed to connect');
      setStatus('Connection failed');
    } finally {
      setIsConnecting(false);
    }
  };

  /**
   * Disconnect from LiveKit
   */
  const disconnect = async () => {
    try {
      await livekitService.disconnect();
      setIsConnected(false);
      setStatus('Disconnected');
      setLastMessage('');
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  };

  /**
   * Toggle connection
   */
  const toggleConnection = () => {
    if (isConnected) {
      disconnect();
    } else {
      connect();
    }
  };

  /**
   * Switch mode
   */
  const switchMode = async (newMode: 'knowledge' | 'certificate') => {
    setMode(newMode);
    
    if (isConnected) {
      await livekitService.switchMode(newMode);
      setLastMessage(`Switched to ${newMode === 'knowledge' ? 'Knowledge' : 'Certificate'} mode`);
    }
  };

  /**
   * Toggle microphone
   */
  const toggleMute = async () => {
    const newMuted = !isMuted;
    await livekitService.setMicrophoneEnabled(!newMuted);
    setIsMuted(newMuted);
  };

  /**
   * Get status color
   */
  const getStatusColor = () => {
    if (!isConnected) return '#6b7280';
    if (status.includes('speaking')) return '#10b981';
    if (status.includes('Listening')) return '#3b82f6';
    return '#f59e0b';
  };

  /**
   * Get mode color
   */
  const getModeColor = () => {
    return mode === 'knowledge' ? '#8b5cf6' : '#3b82f6';
  };

  return (
    <div className="livekit-assistant">
      <div className="assistant-header">
        <h3>LiveKit Voice Assistant</h3>
        <div className="connection-status">
          <span 
            className="status-dot"
            style={{ backgroundColor: getStatusColor() }}
          />
          <span className="status-text">{status}</span>
        </div>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <div className="mode-selector">
        <button
          className={`mode-btn ${mode === 'knowledge' ? 'active' : ''}`}
          onClick={() => switchMode('knowledge')}
          disabled={!isConnected}
        >
          📚 Knowledge
        </button>
        <button
          className={`mode-btn ${mode === 'certificate' ? 'active' : ''}`}
          onClick={() => switchMode('certificate')}
          disabled={!isConnected}
        >
          📝 Certificate
        </button>
      </div>

      <div className="controls">
        <button
          className={`connect-btn ${isConnected ? 'connected' : ''}`}
          onClick={toggleConnection}
          disabled={isConnecting}
        >
          {isConnecting ? '⏳ Connecting...' : isConnected ? '🔴 Disconnect' : '🎤 Connect'}
        </button>
        
        {isConnected && (
          <button
            className={`mute-btn ${isMuted ? 'muted' : ''}`}
            onClick={toggleMute}
          >
            {isMuted ? '🔇 Unmute' : '🔊 Mute'}
          </button>
        )}
      </div>

      {lastMessage && (
        <div className="message-display" style={{ borderColor: getModeColor() }}>
          <div className="message-header">
            {mode === 'knowledge' ? '📚 Knowledge Base' : '📝 Certificate Update'}
          </div>
          <div className="message-content">{lastMessage}</div>
        </div>
      )}

      <div className="quick-tips">
        <h4>Quick Commands:</h4>
        {mode === 'knowledge' ? (
          <ul>
            <li>"What's the max Zs for 32A Type B?"</li>
            <li>"RCD requirements for bathrooms"</li>
            <li>"BS7671 Section 411"</li>
          </ul>
        ) : (
          <ul>
            <li>"Circuit 1 R1+R2 0.25"</li>
            <li>"Set Ze to 0.35"</li>
            <li>"Validate circuit 3 Zs"</li>
          </ul>
        )}
      </div>
    </div>
  );
};