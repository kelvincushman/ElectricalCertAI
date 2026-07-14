// Test login API functionality
const SUPABASE_URL = 'https://khuzdeuwqdrjhxgzbgjr.supabase.co';
const SUPABASE_ANON_KEY = 'REDACTED_JWT';

async function testSupabaseConnection() {
    console.log('Testing Supabase connection...');
    
    try {
        const response = await fetch(`${SUPABASE_URL}/auth/v1/health`, {
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            console.log('✓ Supabase connection successful');
        } else {
            console.error('✗ Supabase connection failed:', response.status, response.statusText);
        }
    } catch (error) {
        console.error('✗ Network error connecting to Supabase:', error.message);
    }
}

async function testLoginEndpoint() {
    console.log('\nTesting login endpoint...');
    
    try {
        const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'test@example.com',
                password: 'testpassword'
            })
        });
        
        const data = await response.json();
        
        if (response.status === 400 && data.error === 'invalid_grant') {
            console.log('✓ Login endpoint is working (invalid credentials as expected)');
        } else if (response.ok) {
            console.log('✓ Login successful (unexpected - test credentials worked)');
        } else {
            console.error('✗ Login endpoint error:', response.status, data);
        }
    } catch (error) {
        console.error('✗ Network error during login test:', error.message);
    }
}

// Run tests
testSupabaseConnection();
testLoginEndpoint();