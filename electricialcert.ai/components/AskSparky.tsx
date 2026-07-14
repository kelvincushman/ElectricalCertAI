

import React, { useState, useRef, useEffect } from 'react';
import { askKnowledgeBase } from '../services/geminiService';
import { Spinner } from './Spinner';
import { Icon } from './common/Icon';
import type { ChatMessage } from '../types';

export const AskSparky: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [ttsEnabled, setTtsEnabled] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    // Audio control functions (deprecated - using LiveKit now)
    const handleSpeak = async (text: string) => {
        // TTS functionality moved to LiveKit voice assistant
        console.log('TTS functionality has been moved to LiveKit voice assistant');
    };

    const handleStopSpeaking = () => {
        // TTS functionality moved to LiveKit voice assistant
        setIsSpeaking(false);
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { sender: 'user', text: input, timestamp: Date.now() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponseText = await askKnowledgeBase(input);
            const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText, timestamp: Date.now() };
            setMessages(prev => [...prev, aiMessage]);
            
            // Automatically speak the AI response if TTS is enabled
            if (ttsEnabled) {
                setTimeout(() => handleSpeak(aiResponseText), 500); // Small delay for better UX
            }
        } catch (error) {
            console.error("Error getting response from AI:", error);
            const errorMessage: ChatMessage = { sender: 'ai', text: "Sorry, I encountered an error. Please try again.", timestamp: Date.now() };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 flex flex-col flex-grow">
            <div className="text-center mb-6">
                <Icon icon="aiChat" className="w-16 h-16 mx-auto mb-2 text-brand-primary"/>
                <h2 className="text-4xl font-bold">Ask Sparky</h2>
                <p className="text-lg text-brand-text-dim">Your AI Assistant for Electrical Expertise</p>
                
                {/* TTS Controls */}
                <div className="flex justify-center items-center gap-4 mt-4">
                    {ttsEnabled && (
                        <>
                            <button
                                onClick={() => setTtsEnabled(!ttsEnabled)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                    ttsEnabled 
                                        ? 'bg-brand-primary text-white' 
                                        : 'bg-gray-600 text-gray-300'
                                }`}
                            >
                                🔊 Voice {ttsEnabled ? 'On' : 'Off'}
                            </button>
                            
                            {isSpeaking && (
                                <button
                                    onClick={handleStopSpeaking}
                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition-colors"
                                >
                                    ⏹️ Stop
                                </button>
                            )}
                        </>
                    )}
                    
                    {!ttsEnabled && (
                        <span className="text-sm text-gray-400">
                            💡 Voice responses available via LiveKit Voice AI
                        </span>
                    )}
                </div>
            </div>

            <div className="flex-grow bg-brand-surface rounded-lg shadow-xl overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.timestamp} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'ai' && <Icon icon="bolt" className="w-8 h-8 flex-shrink-0 text-brand-primary p-1 bg-gray-600 rounded-full" />}
                        <div className={`max-w-xl ${msg.sender === 'user' ? 'bg-brand-primary text-white' : 'bg-gray-700'} rounded-lg`}>
                            <div className="p-3">
                                <p style={{whiteSpace: 'pre-wrap'}}>{msg.text}</p>
                            </div>
                            {/* Individual TTS controls for AI messages */}
                            {msg.sender === 'ai' && ttsEnabled && (
                                <div className="px-3 pb-2 flex justify-end">
                                    <button
                                        onClick={() => handleSpeak(msg.text)}
                                        disabled={isSpeaking}
                                        className="text-xs px-2 py-1 bg-gray-600 hover:bg-gray-500 text-gray-300 rounded transition-colors disabled:opacity-50"
                                        title="Read this message aloud"
                                    >
                                        🔊 Play
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex items-end gap-3 justify-start">
                        <Icon icon="bolt" className="w-8 h-8 flex-shrink-0 text-brand-primary p-1 bg-gray-600 rounded-full animate-pulse" />
                        <div className="max-w-xl p-3 rounded-lg bg-gray-700">
                           <Spinner text="Sparky is thinking..." />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="mt-4 flex gap-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about BS 7671, component specs, etc..."
                    className="flex-grow w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="px-6 py-3 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed font-bold"
                >
                    Send
                </button>
            </div>
        </div>
    );
};