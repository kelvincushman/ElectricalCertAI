import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { creditService, CREDIT_FEATURES } from '../services/creditService';
import { cssVar } from '../styles/theme';

interface ChatAssistantProps {
  certificateType: string;
  certificateData: any;
  onFieldUpdate: (updates: Record<string, any>) => void;
  currentSection?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  fieldUpdates?: Record<string, any>;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  certificateType,
  certificateData,
  onFieldUpdate,
  currentSection
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Hello! I'm iSparky, your AI assistant. I can help you fill in your ${certificateType} certificate. Just tell me what information you'd like to add, and I'll extract and apply it for you.`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage = input.trim();
    setInput('');
    setError(null);

    // Add user message
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    }]);

    setIsProcessing(true);

    try {
      // Skip credit check for now to test functionality
      // const hasCredits = await creditService.checkSufficientCredits(CREDIT_FEATURES.AI_CHAT);
      // if (!hasCredits) {
      //   setError('Insufficient credits. Please purchase more credits to use AI chat.');
      //   setIsProcessing(false);
      //   return;
      // }

      // Create context-aware prompt
      const contextPrompt = createContextPrompt(userMessage);
      console.log('Sending prompt to Gemini:', contextPrompt);
      
      // Get AI response
      const response = await geminiService.analyzeImage('', contextPrompt);
      console.log('Gemini response:', response);
      
      // Parse response
      let aiResponse = 'I understood that. What else can I help with?';
      let fieldUpdates: Record<string, any> = {};
      
      try {
        const jsonMatch = response.match(/```json\n?([\s\S]*?)\n?```/) || response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[1] || jsonMatch[0]);
          aiResponse = parsed.response || aiResponse;
          fieldUpdates = parsed.fieldUpdates || {};
        } else {
          aiResponse = response;
        }
      } catch (e) {
        console.warn('Failed to parse JSON response:', e);
        aiResponse = response;
      }

      // Add assistant message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        fieldUpdates
      }]);

      // Apply field updates
      if (Object.keys(fieldUpdates).length > 0) {
        onFieldUpdate(fieldUpdates);
      }

      // Deduct credits only if certificate has an ID
      if (certificateData.id) {
        try {
          await creditService.deductCredits(
            CREDIT_FEATURES.AI_CHAT,
            certificateData.id,
            `AI chat assistance for ${certificateType} certificate`
          );
        } catch (creditError) {
          console.warn('Credit deduction failed:', creditError);
          // Continue without deducting credits
        }
      }

    } catch (error) {
      console.error('Chat error:', error);
      
      // Temporary fallback for testing when API key issues occur
      if (error instanceof Error && error.message.includes('API_KEY_INVALID')) {
        setError('Gemini API key issue detected. Using demo mode.');
        
        // Demo response
        const demoResponse = `I understand you said "${userMessage}". In a real scenario, I would extract relevant information and update the certificate fields. For now, this is a demo response.`;
        
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: demoResponse,
          timestamp: new Date(),
          fieldUpdates: {}
        }]);
        
        // Demo field update based on common patterns
        if (userMessage.toLowerCase().includes('client name')) {
          const match = userMessage.match(/client name is (.+)/i);
          if (match) {
            onFieldUpdate({ client_name: match[1].trim() });
          }
        }
      } else {
        setError(`Failed to process message: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    } finally {
      setIsProcessing(false);
      inputRef.current?.focus();
    }
  };

  const createContextPrompt = (userInput: string): string => {
    let context = `You are iSparky, an AI assistant helping to fill out electrical certificates. `;
    context += `The user is working on a ${certificateType} certificate. `;
    
    if (currentSection) {
      context += `They are currently in the ${currentSection.replace(/_/g, ' ')} section. `;
    }
    
    // Add relevant current data
    const relevantFields = [
      'client_name', 'client_address', 'installation_address', 
      'inspector_name', 'board_name', 'main_switch_rating'
    ];
    
    const currentData = relevantFields
      .filter(field => certificateData[field])
      .map(field => `${field}: ${certificateData[field]}`)
      .join(', ');
    
    if (currentData) {
      context += `Current data includes: ${currentData}. `;
    }
    
    context += `\n\nUser said: "${userInput}"\n\n`;
    context += `Extract any certificate field information from the user's input. `;
    context += `Common fields include: client_name, client_email, client_phone, client_address, `;
    context += `installation_address, installation_postcode, inspector_name, inspector_registration, `;
    context += `board_name, board_location, main_switch_rating, circuit details, test results, etc. `;
    context += `\n\nRespond conversationally and confirm what you understood. `;
    context += `Format: { "response": "your message", "fieldUpdates": { "field_name": "value" } }`;
    
    return context;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <h3 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>
        Chat with iSparky
      </h3>
      
      {/* Chat Messages */}
      <div style={{
        height: '400px',
        overflowY: 'auto',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
      }}>
        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={{
              maxWidth: '70%',
              padding: '12px 16px',
              borderRadius: '12px',
              backgroundColor: message.role === 'user' ? cssVar.primary : '#ffffff',
              color: message.role === 'user' ? '#ffffff' : '#333333',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}>
              <div style={{ marginBottom: '4px' }}>
                {message.content}
              </div>
              {message.fieldUpdates && Object.keys(message.fieldUpdates).length > 0 && (
                <div style={{
                  marginTop: '8px',
                  paddingTop: '8px',
                  borderTop: '1px solid rgba(0,0,0,0.1)',
                  fontSize: '12px',
                  opacity: 0.8,
                }}>
                  ✓ Updated: {Object.keys(message.fieldUpdates).join(', ')}
                </div>
              )}
              <div style={{
                fontSize: '11px',
                opacity: 0.7,
                marginTop: '4px',
              }}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              padding: '12px 16px',
              borderRadius: '12px',
              backgroundColor: '#ffffff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Error Display */}
      {error && (
        <div style={{
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '6px',
          padding: '10px',
          marginBottom: '15px',
          color: '#c00',
          fontSize: '14px',
        }}>
          {error}
        </div>
      )}

      {/* Input Area */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here..."
          disabled={isProcessing}
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: '8px',
            border: '2px solid #e0e0e0',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = cssVar.primary;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#e0e0e0';
          }}
        />
        <button
          onClick={handleSendMessage}
          disabled={isProcessing || !input.trim()}
          style={{
            padding: '12px 24px',
            backgroundColor: cssVar.primary,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.2s',
            opacity: isProcessing || !input.trim() ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (!isProcessing && input.trim()) {
              e.currentTarget.style.backgroundColor = cssVar.primaryDark;
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = cssVar.primary;
          }}
        >
          {isProcessing ? 'Sending...' : 'Send'}
        </button>
      </div>

      {/* Help Text */}
      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#f0f4ff',
        borderRadius: '6px',
        fontSize: '14px',
        color: '#555',
      }}>
        <strong>Quick Tips:</strong>
        <ul style={{ margin: '5px 0 0 20px', padding: 0 }}>
          <li>Tell me client details: "Client is John Smith at 123 High Street"</li>
          <li>Add circuit info: "Circuit 1 is kitchen sockets, 32A MCB"</li>
          <li>Specify test results: "Ze is 0.35 ohms, PFC is 1.2kA"</li>
          <li>Multiple items: "Board is DB1 in the garage with 10 ways"</li>
        </ul>
      </div>

      <style>{`
        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .typing-indicator span {
          width: 8px;
          height: 8px;
          background-color: #999;
          border-radius: 50%;
          animation: typing 1.4s infinite;
        }
        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.7;
          }
          30% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};