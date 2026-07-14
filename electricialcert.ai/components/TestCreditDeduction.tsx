import React, { useState } from 'react';
import { creditService, CREDIT_FEATURES } from '../services/creditService';
import { supabase } from '../services/supabaseClient';

export const TestCreditDeduction: React.FC = () => {
  const [log, setLog] = useState<string[]>([]);
  
  const addLog = (message: string) => {
    setLog(prev => [...prev, `${new Date().toISOString()}: ${message}`]);
  };

  const testDirectRPC = async () => {
    addLog('Testing direct RPC call...');
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        addLog('ERROR: No user logged in');
        return;
      }
      addLog(`User ID: ${user.id}`);

      // Check current balance
      const { data: credits, error: creditsError } = await supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      addLog(`Current balance: ${credits?.balance || 0}`);

      // Call RPC directly
      const { data, error } = await supabase.rpc('deduct_credits', {
        p_user_id: user.id,
        p_amount: 1,
        p_description: 'Test deduction',
        p_reference_type: 'certificate_generation',
        p_reference_id: 'test-' + Date.now()
      });

      if (error) {
        addLog(`RPC ERROR: ${error.message}`);
        addLog(`Error details: ${JSON.stringify(error)}`);
      } else {
        addLog(`RPC Success: ${data}`);
      }

      // Check balance after
      const { data: creditsAfter } = await supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      addLog(`New balance: ${creditsAfter?.balance || 0}`);

    } catch (error) {
      addLog(`EXCEPTION: ${error}`);
    }
  };

  const testCreditService = async () => {
    addLog('Testing creditService.deductCredits...');
    
    try {
      const result = await creditService.deductCredits(
        CREDIT_FEATURES.CERTIFICATE_GENERATION,
        'test-' + Date.now(),
        'Test from debug component'
      );

      addLog(`Result: ${JSON.stringify(result)}`);
    } catch (error) {
      addLog(`EXCEPTION: ${error}`);
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px', margin: '20px' }}>
      <h3>Credit Deduction Debug Tool</h3>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={testDirectRPC} style={{ marginRight: '10px' }}>
          Test Direct RPC
        </button>
        <button onClick={testCreditService}>
          Test Credit Service
        </button>
        <button onClick={() => setLog([])} style={{ marginLeft: '20px' }}>
          Clear Log
        </button>
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        padding: '10px', 
        borderRadius: '4px',
        fontFamily: 'monospace',
        fontSize: '12px',
        maxHeight: '400px',
        overflow: 'auto'
      }}>
        {log.length === 0 ? (
          <p>Click a button to start testing...</p>
        ) : (
          log.map((entry, i) => <div key={i}>{entry}</div>)
        )}
      </div>
    </div>
  );
};