import React, { useState, useEffect, useRef } from 'react';
import { Spinner } from '../Spinner';
import { Icon } from './Icon';
import type { CertificateSection } from '../../types';
import { extractSectionData } from '../../services/geminiService';
// Voice hooks removed - using LiveKit Voice Assistant instead

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface InteractiveChatSectionProps {
  heading: string;
  description: string;
  section: CertificateSection;
  onMessageSent?: (message: string) => void;
  initialMessage?: string;
  onSetSectionData: (data: any) => void;
  sectionData: any;
  showPoweredByLabel?: boolean;
  showGlobalVoiceControls?: boolean;
  messagePlaceholder?: string;
}

const DataDisplay: React.FC<{ data: any }> = ({ data }) => {
  const entries = Object.entries(data || {}).filter(([, value]) => value !== null && value !== undefined && value !== '');
  if (entries.length === 0) {
    return <p className="text-sm text-brand-text-dim italic">No data recorded for this section yet.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {entries.map(([key, value]) => (
        <div key={key} className="bg-gray-900 p-3 rounded-lg">
          <p className="text-xs text-brand-text-dim capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
          <p className="font-semibold text-brand-text">{String(value)}</p>
        </div>
      ))}
    </div>
  );
};

export const InteractiveChatSection: React.FC<InteractiveChatSectionProps> = ({
  heading,
  description,
  section,
  onMessageSent,
  initialMessage,
  onSetSectionData,
  sectionData,
  showPoweredByLabel = true,
  showGlobalVoiceControls = false,
  messagePlaceholder = "Tell Sparky the details..."
}) => {
  // States for the chat interface
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // States for voice interaction modes
  const [conversationMode, setConversationMode] = useState(false);
  const [voiceAgentMode, setVoiceAgentMode] = useState(false);
  const conversationModeRef = useRef<boolean>(false);
  
  // Reference for auto-scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Voice functionality moved to LiveKit Voice Assistant
  const isElevenLabsAvailable = false;
  const isSpeaking = false;
  const isListening = false;
  const transcript = '';
  const speechError = null;
  const voiceAgentError = null;
  const isVoiceAgentAvailable = false;
  const isVoiceAgentActive = false;
  const isVoiceAgentListening = false;
  
  const speak = (text: string) => {
    console.log('Voice functionality moved to LiveKit Voice Assistant');
  };
  const stop = () => {};
  const startListening = (continuous?: boolean) => {};
  const stopListening = () => {};
  const setTranscript = (text: string) => {};
  const startVoiceAgentSession = async () => {};
  const startVoiceAgentListening = () => {};
  const stopVoiceAgentSession = () => {};

  // Set up initial message from Sparky
  useEffect(() => {
    const defaultPrompt = `Hello! I'm Sparky. Let's work on the "${section.title}" section. You can tell me the details, or ask me to list the fields we need to fill in. What's the first piece of information?`;
    const promptToUse = initialMessage || defaultPrompt;
    
    const initialMsg = { 
      role: 'model' as const, 
      parts: [{ text: promptToUse }] 
    };
    
    setMessages([initialMsg]);
    
    // Use ElevenLabs voice for initial greeting
    if (isElevenLabsAvailable) {
      setTimeout(() => speak(promptToUse), 500);
    }
  }, [section.id, section.title, speak, initialMessage, isElevenLabsAvailable]);

  // Update input field when speech is transcribed
  useEffect(() => {
    if (transcript) {
      setInput(prev => (prev ? prev + ' ' : '') + transcript);
      setTranscript(''); // Reset transcript after consuming
    }
  }, [transcript, setTranscript]);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(scrollToBottom, [messages, isLoading]);

  // Listen for silence detection events when in continuous mode
  useEffect(() => {
    const handleSilenceDetected = (event: Event) => {
      const customEvent = event as CustomEvent;
      console.log('Silence detected with transcript:', customEvent.detail?.transcript);
      
      if (conversationMode && customEvent.detail?.transcript) {
        setInput(customEvent.detail.transcript);
        handleSend();
      }
    };

    document.addEventListener('speech-silence-detected', handleSilenceDetected);
    
    return () => {
      document.removeEventListener('speech-silence-detected', handleSilenceDetected);
    };
  }, [conversationMode]);

  // Send message to AI and process response
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);
    
    // If in conversation mode, temporarily pause listening while AI responds
    if (conversationMode && isListening) {
      stopListening();
    }

    // Add user message to chat
    const userMsg = { role: 'user' as const, parts: [{ text: userMessage }] };
    setMessages(prev => [...prev, userMsg]);

    try {
      // Send to onMessageSent callback if provided (for external handling)
      if (onMessageSent) {
        onMessageSent(userMessage);
      }

      // Extract data using AI and get response
      const result = await extractSectionData(
        messages, 
        userMessage, 
        section.id, 
        sectionData || {}
      );
      
      // Update data if AI extracted information
      if (result.dataToUpdate && Object.keys(result.dataToUpdate).length > 0) {
        onSetSectionData(result.dataToUpdate);
      }
      
      // Add AI response to chat
      if (result.aiResponse) {
        const aiMessage = { role: 'model' as const, parts: [{ text: result.aiResponse }] };
        setMessages(prev => [...prev, aiMessage]);
        
        // Use ElevenLabs to speak the response
        if (isElevenLabsAvailable) {
          await speak(result.aiResponse);
          
          // After speaking, restart continuous listening if in conversation mode
          if (conversationMode && conversationModeRef.current) {
            console.log('Restarting continuous listening after AI response');
            setTimeout(() => startListening(true), 300);
          }
        }
      }
    } catch (error) {
      console.error("Error processing chat:", error);
      const errorMessage = { 
        role: 'model' as const, 
        parts: [{ text: "Sorry, I had trouble with that. Could you try again?" }] 
      };
      setMessages(prev => [...prev, errorMessage]);
      
      if (isElevenLabsAvailable) {
        speak("Sorry, I had trouble with that. Could you try again?");
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle keyboard input (Enter to submit)
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Toggle continuous conversation mode or Voice Agent mode
  const toggleVoiceMode = () => {
    // If Voice Agent is active or standard listening is active, stop everything
    if (isListening || conversationMode || isVoiceAgentActive || voiceAgentMode) {
      // Stop all voice modes
      stopListening();
      if (isVoiceAgentActive) {
        stopVoiceAgentSession();
      }
      setConversationMode(false);
      setVoiceAgentMode(false);
      conversationModeRef.current = false;
      return;
    }
    
    // If ElevenLabs Voice Agent is available, prefer that for advanced functionality
    if (isVoiceAgentAvailable && isElevenLabsAvailable) {
      // Start ElevenLabs Voice Agent mode
      setVoiceAgentMode(true);
      startVoiceAgentSession().then(() => {
        startVoiceAgentListening();
      });
    } else {
      // Fall back to standard continuous conversation mode
      setConversationMode(true);
      conversationModeRef.current = true;
      startListening(true); // true = continuous mode
    }
  };

  return (
    <div className="flex flex-col h-full min-h-[60vh]">
      {/* Header section with title and voice controls */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text mb-1">{heading || section.title}</h2>
          <p className="text-lg text-brand-text-dim">{description || section.description}</p>
        </div>
        
        {/* Voice status indicators */}
        <div className="flex items-center gap-3">
          {isElevenLabsAvailable && (
            <div className="flex items-center gap-2 px-3 py-1 bg-green-600/20 text-green-400 rounded-md text-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              ElevenLabs Voice Active
            </div>
          )}
          
          {!isElevenLabsAvailable && (
            <div className="flex items-center gap-2 px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-md text-sm">
              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
              Browser Voice
            </div>
          )}
          
          {isSpeaking && (
            <button
              onClick={stop}
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition-colors"
            >
              🔇 Stop Voice
            </button>
          )}
          
          {showGlobalVoiceControls && conversationMode && (
            <div className="flex items-center gap-2 px-3 py-1 bg-purple-600/20 text-purple-400 rounded-md text-sm">
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              Hands-free Conversation
            </div>
          )}
        </div>
      </div>
  
      {/* Recorded data section */}
      <div className="mb-4 p-4 bg-gray-800 rounded-lg">
        <h4 className="font-bold text-brand-text mb-2">Recorded Data</h4>
        <DataDisplay data={sectionData} />
      </div>
  
      {/* Chat messages */}
      <div className="flex-grow bg-gray-800 rounded-lg shadow-inner overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <Icon icon="bolt" className="w-8 h-8 flex-shrink-0 text-brand-primary p-1 bg-gray-900 rounded-full" />
            )}
            <div className={`max-w-xl p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-primary text-white' : 'bg-gray-700'}`}>
              <p style={{ whiteSpace: 'pre-wrap' }}>{msg.parts[0].text}</p>
            </div>
          </div>
        ))}
        
        {/* Loading indicator when AI is thinking */}
        {isLoading && (
          <div className="flex items-end gap-3 justify-start">
            <Icon icon="bolt" className="w-8 h-8 flex-shrink-0 text-brand-primary p-1 bg-gray-900 rounded-full animate-pulse" />
            <div className="max-w-xl p-3 rounded-lg bg-gray-700">
              <Spinner text="Sparky is thinking..." />
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input section with text field and buttons */}
      <div className="mt-4">
        <div className="flex gap-2 items-center">
          <div className="flex-grow relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={messagePlaceholder}
              className="w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition pr-12"
              disabled={isLoading}
            />
            
            {/* Microphone button with visual indicators for conversation mode */}
            <button
              onClick={toggleVoiceMode}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${(
                voiceAgentMode 
                  ? 'bg-blue-600 text-white' 
                  : conversationMode 
                    ? 'bg-purple-600 text-white' 
                    : isListening || isVoiceAgentListening
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'text-brand-text-dim hover:bg-gray-600'
              )}`}
              aria-label={voiceAgentMode ? "Exit Voice Agent mode" : conversationMode ? "Exit conversation mode" : isListening ? "Stop listening" : "Start voice conversation"}
              disabled={isLoading}
            >
              {voiceAgentMode ? (
                <span className="relative">
                  <Icon icon="microphone" className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                </span>
              ) : conversationMode ? (
                <span className="relative">
                  <Icon icon="microphone" className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                </span>
              ) : (
                <Icon icon="microphone" className="w-5 h-5" />
              )}
            </button>
          </div>
          
          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed font-bold"
          >
            Send
          </button>
        </div>
        
        {/* Error display for speech recognition */}
        {speechError && <p className="text-xs text-red-400 mt-1 pl-1">Microphone error: {speechError}</p>}
        {voiceAgentError && <p className="text-xs text-red-400 mt-1 pl-1">Voice Agent error: {voiceAgentError}</p>}
        
        {/* Voice mode instructions */}
        {voiceAgentMode && (
          <p className="text-xs text-blue-400 mt-1 pl-1">
            ElevenLabs Voice Agent active. Have a natural conversation with Sparky - he'll automatically extract certificate data.
          </p>
        )}
        {conversationMode && (
          <p className="text-xs text-green-400 mt-1 pl-1">
            Hands-free conversation active. Just speak naturally and pause when you're done.
          </p>
        )}
      </div>
      
      {/* Powered by label */}
      {showPoweredByLabel && (
        <div className="mt-4 text-center text-sm text-brand-text-dim">
          Powered by Google Gemini AI & ElevenLabs {isVoiceAgentAvailable ? "Voice Agent" : "Voice"}
        </div>
      )}
    </div>
  );
};
