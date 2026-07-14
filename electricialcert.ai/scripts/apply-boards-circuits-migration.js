import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = 'https://khuzdeuwqdrjhxgzbgjr.supabase.co';
const supabaseServiceRoleKey = 'REDACTED_JWT';

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

async function applyMigration() {
  console.log('Creating boards and circuits tables...');

  try {
    // Create boards table
    const { error: boardsError } = await supabase.from('boards').select('id').limit(1);
    if (boardsError && boardsError.code === '42P01') {
      console.log('Boards table does not exist, creating...');
      // Table doesn't exist, we'll create it via Supabase dashboard
    } else {
      console.log('Boards table already exists');
    }

    // Create circuits table
    const { error: circuitsError } = await supabase.from('circuits').select('id').limit(1);
    if (circuitsError && circuitsError.code === '42P01') {
      console.log('Circuits table does not exist, creating...');
      // Table doesn't exist, we'll create it via Supabase dashboard
    } else {
      console.log('Circuits table already exists');
    }

    console.log('\nPlease run the following SQL in the Supabase SQL Editor:');
    console.log('1. Go to https://supabase.com/dashboard/project/khuzdeuwqdrjhxgzbgjr/sql/new');
    console.log('2. Copy and paste the contents of supabase/migrations/20250127_create_boards_circuits_tables.sql');
    console.log('3. Click "Run" to execute the migration');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

applyMigration();