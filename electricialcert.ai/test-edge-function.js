// Test LiveKit edge function directly
const SUPABASE_URL = 'https://khuzdeuwqdrjhxgzbgjr.supabase.co';
const SUPABASE_ANON_KEY = 'REDACTED_JWT';

async function testEdgeFunction() {
  try {
    console.log('Testing LiveKit edge function...');
    
    const response = await fetch(`${SUPABASE_URL}/functions/v1/livekit-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        roomName: 'test-room',
        participantName: 'test-user',
        metadata: {
          type: 'electrician',
          certificateMode: true
        }
      })
    });

    console.log('Response status:', response.status);
    
    const data = await response.json();
    console.log('Response data:', data);
    
    if (data.token) {
      console.log('✅ Token generated successfully!');
      console.log('Token (first 50 chars):', data.token.substring(0, 50) + '...');
    } else {
      console.log('❌ No token in response');
    }
  } catch (error) {
    console.error('❌ Error testing edge function:', error);
  }
}

testEdgeFunction();