import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

export const ConnectionTest: React.FC = () => {
  const [status, setStatus] = useState<'testing' | 'success' | 'error'>('testing');
  const [message, setMessage] = useState('');

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      // Test Supabase connection
      const { error } = await supabase.auth.getSession();
      
      if (error) {
        setStatus('error');
        setMessage(`Supabase Error: ${error.message}`);
      } else {
        setStatus('success');
        setMessage('✅ Supabase connection successful!');
      }
    } catch (err) {
      setStatus('error');
      setMessage(`Connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  if (status === 'testing') {
    return (
      <div className="fixed top-4 right-4 bg-blue-900 text-blue-200 px-4 py-2 rounded-md">
        Testing connection...
      </div>
    );
  }

  return (
    <div className={`fixed top-4 right-4 px-4 py-2 rounded-md ${
      status === 'success' 
        ? 'bg-green-900 text-green-200' 
        : 'bg-red-900 text-red-200'
    }`}>
      {message}
    </div>
  );
};
