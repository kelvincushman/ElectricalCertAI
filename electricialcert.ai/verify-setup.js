import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

console.log('🔍 ElectricalCertAI Setup Verification\n');

// Check environment variables
console.log('1. Checking environment variables...');
if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  console.error('   Please ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set');
  process.exit(1);
}
console.log('✅ Environment variables found\n');

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyTables() {
  console.log('2. Checking database tables...');
  
  const tables = [
    'user_profiles',
    'certificates',
    'clients',
    'installations',
    'certificate_templates'
  ];
  
  let allTablesExist = true;
  
  for (const table of tables) {
    try {
      const { error } = await supabase
        .from(table)
        .select('count')
        .limit(1);
      
      if (error) {
        console.error(`❌ Table '${table}': NOT FOUND or NO ACCESS`);
        console.error(`   Error: ${error.message}`);
        allTablesExist = false;
      } else {
        console.log(`✅ Table '${table}': EXISTS`);
      }
    } catch (err) {
      console.error(`❌ Table '${table}': ERROR - ${err.message}`);
      allTablesExist = false;
    }
  }
  
  return allTablesExist;
}

async function checkAuth() {
  console.log('\n3. Checking authentication...');
  
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Auth check failed:', error.message);
      return false;
    }
    
    if (session) {
      console.log('✅ Authenticated as:', session.user.email);
    } else {
      console.log('ℹ️  Not authenticated (this is normal if you haven\'t logged in)');
    }
    
    return true;
  } catch (err) {
    console.error('❌ Auth check error:', err.message);
    return false;
  }
}

async function runVerification() {
  const tablesOk = await verifyTables();
  const authOk = await checkAuth();
  
  console.log('\n📊 Summary:');
  if (tablesOk && authOk) {
    console.log('✅ Everything looks good! Your database is properly set up.');
    console.log('\nNext steps:');
    console.log('1. Start your dev server: npm run dev');
    console.log('2. Sign up at: http://localhost:5175/signup');
    console.log('3. Start creating certificates!');
  } else {
    console.log('❌ Setup incomplete. Please follow these steps:');
    if (!tablesOk) {
      console.log('\n1. Run the database setup:');
      console.log('   - Go to your Supabase Dashboard');
      console.log('   - Open SQL Editor');
      console.log('   - Run the contents of /supabase/setup-all-tables.sql');
    }
    console.log('\n2. Check your .env.local file has correct credentials');
    console.log('3. Make sure your Supabase project is not paused');
  }
}

runVerification().catch(console.error);