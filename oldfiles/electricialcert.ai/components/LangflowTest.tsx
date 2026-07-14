import React, { useState } from 'react';
import { langflowService } from '../services/langflowService';

export const LangflowTest: React.FC = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testLangflow = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await langflowService.sendMessage(message || 'Hello, can you help me with electrical certificates?');
      setResponse(result.message);
      
      if (result.error) {
        setError(result.error);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const isConfigured = langflowService.isAvailable();

  return (
    <div style={{
      position: 'fixed',
      bottom: 80,
      right: 20,
      background: 'white',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      maxWidth: '400px',
      zIndex: 999
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>Langflow Test</h3>
      
      <div style={{ marginBottom: '10px', fontSize: '14px' }}>
        <strong>Status:</strong> {isConfigured ? '✅ Configured' : '❌ Not Configured'}
      </div>

      {isConfigured && (
        <>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message to test Langflow..."
            style={{
              width: '100%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '6px',
              border: '1px solid #ddd',
              resize: 'vertical',
              minHeight: '60px'
            }}
          />

          <button
            onClick={testLangflow}
            disabled={loading}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
              width: '100%',
              marginBottom: '10px'
            }}
          >
            {loading ? 'Testing...' : 'Test Langflow'}
          </button>

          {response && (
            <div style={{
              padding: '10px',
              background: '#e8f5e9',
              borderRadius: '6px',
              marginTop: '10px',
              fontSize: '14px'
            }}>
              <strong>Response:</strong><br />
              {response}
            </div>
          )}

          {error && (
            <div style={{
              padding: '10px',
              background: '#ffebee',
              borderRadius: '6px',
              marginTop: '10px',
              fontSize: '14px',
              color: '#c62828'
            }}>
              <strong>Error:</strong><br />
              {error}
            </div>
          )}
        </>
      )}
    </div>
  );
};