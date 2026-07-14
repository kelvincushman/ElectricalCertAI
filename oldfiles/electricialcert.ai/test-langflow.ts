// Test script for Langflow connectivity
// Run with: npx tsx test-langflow.ts

async function testLangflow() {
  const apiKey = process.env.Langflow_API_KEY || 'sk-xlNQOfcE8CK9gnrPjqi6f_dR5lMeTeiaJbmopXFZRwg';
  const baseUrl = process.env.LANGFLOW_URL || 'http://vm-aigentisflow-riy6fa-afaf7d-18-171-67-29.traefik.me';
  const flowId = process.env.LANGFLOW_FLOW_ID || '99d747d4-fdb8-4974-9aca-a3baa6b90bd5';
  
  console.log('🧠 Testing Langflow AI Brain Connection...\n');
  console.log('Configuration:');
  console.log('- URL:', baseUrl);
  console.log('- Flow ID:', flowId);
  console.log('- API Key:', apiKey.substring(0, 15) + '...');
  
  try {
    // Test 1: Basic connectivity
    console.log('\n📡 Testing basic connectivity...');
    const healthResponse = await fetch(`${baseUrl}/health`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'x-api-key': apiKey
      }
    });
    
    if (healthResponse.ok) {
      console.log('✅ Langflow server is reachable');
    } else {
      console.log('⚠️  Health check returned:', healthResponse.status);
    }
    
    // Test 2: Send a test message to the flow
    console.log('\n💬 Testing flow interaction...');
    const testMessage = 'Hello, I need help with an electrical installation certificate.';
    
    const payload = {
      input_value: testMessage,
      output_type: 'chat',
      input_type: 'chat',
      tweaks: {
        session_id: 'test-session-' + Date.now(),
        context: {
          certificateType: 'EIC',
          testMode: true
        }
      }
    };
    
    console.log('Sending test message:', testMessage);
    
    const response = await fetch(`${baseUrl}/api/v1/run/${flowId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'x-api-key': apiKey
      },
      body: JSON.stringify(payload)
    });
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Flow request failed:', errorText);
      return;
    }
    
    const data = await response.json();
    console.log('✅ Flow response received');
    
    // Extract output (structure depends on your flow)
    const output = data.outputs?.[0]?.outputs?.[0]?.value || 
                  data.result || 
                  data.output ||
                  data;
    
    console.log('\n🤖 AI Response:');
    console.log(typeof output === 'string' ? output : JSON.stringify(output, null, 2));
    
    // Test 3: Test different message types
    console.log('\n🔧 Testing electrical context...');
    const technicalMessage = 'What is the maximum Zs value for a 32A Type B MCB?';
    
    const technicalPayload = {
      input_value: technicalMessage,
      output_type: 'chat',
      input_type: 'chat',
      tweaks: {
        session_id: 'test-session-' + Date.now(),
        context: {
          topic: 'electrical_regulations',
          query_type: 'technical'
        }
      }
    };
    
    const techResponse = await fetch(`${baseUrl}/api/v1/run/${flowId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'x-api-key': apiKey
      },
      body: JSON.stringify(technicalPayload)
    });
    
    if (techResponse.ok) {
      const techData = await techResponse.json();
      const techOutput = techData.outputs?.[0]?.outputs?.[0]?.value || 
                        techData.result || 
                        techData.output ||
                        techData;
      
      console.log('Technical question:', technicalMessage);
      console.log('AI Response:', typeof techOutput === 'string' ? techOutput : JSON.stringify(techOutput, null, 2));
    }
    
    console.log('\n✅ All Langflow tests completed!');
    
  } catch (error) {
    console.error('\n❌ Langflow test failed:', error);
    console.error('\nPossible issues:');
    console.error('1. Check if the Langflow URL is accessible');
    console.error('2. Verify the API key is correct');
    console.error('3. Ensure the flow ID matches your ElectricalCertAI flow');
    console.error('4. Check if the flow is published/deployed');
  }
}

// Load environment variables
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

testLangflow();